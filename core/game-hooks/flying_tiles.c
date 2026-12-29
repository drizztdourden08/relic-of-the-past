/* @layer core-game-hooks @kind native */
// Designs for the rooms whose floor tiles rise and fly at the player (kFlyingTiles_Gate).
//
// The vendored spawner (overlord 0x14) waits 128 frames, then sends 22 tiles from fixed places, one
// every 96 frames, and retires. A design keeps that length and shows itself first: its whole drawing is
// pressed into the floor within the vendored first wait. Then up to 22 of its big tiles rise out of it,
// in the design's own order and rhythm. Each is the vendored sprite, spawned by the vendored function,
// and only its place differs. A tile the player stands on stays where it is.
//
// One of the allowed designs is picked as the room is entered; with several, never the one of the time
// before. A design that cannot be read on the floor of this room gives way to another allowed one, and
// when none of them can, to any that can. A room that fits none runs the vendored code.
//
// All state sits in bytes of the spawner's own row in the overlord table, so a save state holds it:
//   gen3  0 while the vendored code owns the room, else 1 + design * 2 + layout
//   gen1  the step: the steps of the drawing, then one per tile
//   gen2  steps of two frames until the next step, so a byte holds a rest of up to 510 frames
//   offset_sprite_pos  (read outdoors only) x in 5 bits, y in 5 bits, then the last design + 1
// When the bit goes down, or the design is unknown, a room in progress goes back to the vendored code
// at the tile it had reached.
#include "game_hooks_internal.h"
#include "flying_tiles.h"
#include "src/overlord.h"

enum {
  kLayouts = 2,
  kVendoredTiles = 22,
  kPressTicks = 2,
  kLookTicks = 18,
  kVendoredWait = 0xe0,
  kStepMask = 0x1f,
  kLookShift = 5,
  kRisingState = 1,
  kRiseFrames = 128,
  kLeastPressed = 2,
  kPressSound = 0x25,
  kFlyingTileSprite = 0x94,
  kSpriteSlots = 16,
  kSlotsKeptFree = 1,
  kLinkClearance = 20,
};

static int PopRandom(uint32 *pool) {
  int skip = __builtin_popcount(*pool) > 1 ? GetRandomNumber() % __builtin_popcount(*pool) : 0;
  uint32 rest = *pool;
  while (skip-- > 0)
    rest &= rest - 1;
  int design = __builtin_ctz(rest);
  *pool &= ~(1u << design);
  return design;
}

static bool TryDesign(int k, int design) {
  for (int index = 0; index < kLayouts; index++) {
    const FlyingTileLayout *layout = FlyingTiles_Layout(design, index);
    FlyingTilePlace place;
    if (layout == NULL || !FlyingTiles_FindPlace(k, layout, &place))
      continue;
    overlord_gen3[k] = (uint8)(1 + design * kLayouts + index);
    overlord_offset_sprite_pos[k] = (uint16)((design + 1) << 10 | place.y << 5 | place.x);
    return true;
  }
  return false;
}

static bool TryAnyOf(int k, uint32 pool) {
  while (pool != 0)
    if (TryDesign(k, PopRandom(&pool)))
      return true;
  return false;
}

static bool StartDesign(int k) {
  uint32 all = (1u << FlyingTiles_Designs()) - 1, allowed = FlyingTiles_Allowed();
  int last = (overlord_offset_sprite_pos[k] >> 10) - 1;
  uint32 before = last >= 0 && last < FlyingTiles_Designs() ? 1u << last : 0;
  if (allowed == 0)
    return false;
  return TryAnyOf(k, allowed & ~before) || TryAnyOf(k, allowed & before) || TryAnyOf(k, all & ~allowed);
}

static bool HandBack(int k, int steps) {
  overlord_gen1[k] = (uint8)clampi(overlord_gen1[k] - steps, 0, kVendoredTiles - 1);
  overlord_gen2[k] = kVendoredWait;
  overlord_gen3[k] = 0;
  return false;
}

static void PressStep(int k, const FlyingTileLayout *layout, int left, int top) {
  int step = overlord_gen1[k] + 1;
  for (int i = 0; i < layout->width * layout->height; i++) {
    uint8 cell = layout->cells[i];
    int x = left + i % layout->width, y = top + i / layout->width;
    if ((cell & kStepMask) == step && FlyingTiles_IsFloor(k, x, y))
      FlyingTiles_Press(k, x, y, cell >> kLookShift);
  }
  if (step & 1)
    sound_effect_2 = kPressSound;
  overlord_gen2[k] = step == layout->steps ? kLookTicks : kPressTicks;
}

// A room full of enemies keeps a slot for what they drop, unless no tile is in the air.
static bool SlotsAreShort(void) {
  int free = 0, tiles = 0;
  for (int j = 0; j < kSpriteSlots; j++) {
    free += sprite_state[j] == 0;
    tiles += sprite_state[j] != 0 && sprite_type[j] == kFlyingTileSprite;
  }
  return tiles > 0 && free <= kSlotsKeptFree;
}

static bool CanRise(int k, int x, int y) {
  int pressed = 0;
  for (int i = 0; i < 4; i++)
    pressed += FlyingTiles_IsPressed(k, x + (i & 1), y + (i >> 1));
  if (pressed < kLeastPressed)
    return false;
  int dx = (overlord_x_hi[k] << 8 | x * 8) - link_x_coord, dy = (overlord_y_hi[k] << 8 | y * 8) - (link_y_coord + 8);
  return abs(dx) >= kLinkClearance || abs(dy) >= kLinkClearance;
}

// The vendored tile's first state only draws its hollow, which the drawing already holds, so it starts
// in the next one.
static int RaiseTile(int k, int x, int y) {
  uint8 step = overlord_gen1[k];
  overlord_gen1[k] = 0;
  int j = TileRoom_SpawnTile(k);
  overlord_gen1[k] = step;
  if (j < 0)
    return j;
  sprite_x_lo[j] = (uint8)(x * 8);
  sprite_y_lo[j] = (uint8)(y * 8 - 8);
  sprite_ai_state[j] = kRisingState;
  sprite_delay_main[j] = kRiseFrames;
  return j;
}

// False while no sprite slot is free: the step is tried again the next frame.
static bool RiseStep(int k, const FlyingTileLayout *layout, int left, int top) {
  int tile = overlord_gen1[k] - layout->steps;
  int x = left + layout->spots[tile * 2], y = top + layout->spots[tile * 2 + 1];
  if (CanRise(k, x, y) && (SlotsAreShort() || RaiseTile(k, x, y) < 0))
    return false;
  if (tile + 1 == layout->count)
    overlord_type[k] = 0;
  else
    overlord_gen2[k] = layout->waits[tile + 1];
  return true;
}

bool GameHook_FlyingTiles(int k) {
  bool on = (enhanced_features2 & kFlyingTiles_Gate) && FlyingTiles_Designs() > 0;
  if (overlord_gen3[k] == 0) {
    bool entering = overlord_gen1[k] == 0 && overlord_gen2[k] == 0;
    if (!on || !entering || !StartDesign(k))
      return false;
  }
  int index = overlord_gen3[k] - 1;
  const FlyingTileLayout *layout = index < FlyingTiles_Designs() * kLayouts ? FlyingTiles_Layout(index / kLayouts, index % kLayouts) : NULL;
  if (!on || layout == NULL)
    return HandBack(k, layout != NULL ? layout->steps : 0);
  if (overlord_gen2[k] != 0) {
    overlord_gen2[k] -= frame_counter & 1;
    return true;
  }
  int left = overlord_offset_sprite_pos[k] & 0x1f, top = overlord_offset_sprite_pos[k] >> 5 & 0x1f;
  if (overlord_gen1[k] < layout->steps)
    PressStep(k, layout, left, top);
  else if (!RiseStep(k, layout, left, top))
    return true;
  overlord_gen1[k]++;
  return true;
}
