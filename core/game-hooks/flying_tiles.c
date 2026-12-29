/* @layer core-game-hooks @kind native */
// Patterns for the rooms whose floor tiles rise and fly at the player (kFlyingTiles_Gate).
//
// The vendored spawner (overlord 0x14) waits 128 frames, then sends 22 tiles from fixed places, one
// every 96 frames, and retires. A pattern keeps that length and shows itself first: the hollows of all
// its tiles are pressed into the floor one after the other within the vendored first wait, so the shape
// lies there before anything flies. The tiles then rise out of the hollows in the pattern's own rhythm.
// Each tile is the vendored sprite, spawned by the vendored function, and only its place differs.
//
// The host sends the patterns and the set of those it allows (WasmSetFlyingTiles). One is picked as the
// room is entered; with several allowed, never the one of the time before. The first layout that fits
// is used, and a room that fits none of them runs the vendored code.
//
// All state sits in bytes of the spawner's own row in the overlord table, so a save state holds it:
//   gen3  0 while the vendored code owns the room, else 1 + pattern * 2 + layout, bit 6 for mirrored
//   gen1  the step: a hollow per tile, then a tile per tile
//   gen2  steps of two frames until the next step, so a byte holds a rest of up to 510 frames
//   offset_sprite_pos  (read outdoors only) low byte the place, high byte the last pattern + 1
// When the bit goes down, or the pattern is unknown, a room in progress goes back to the vendored code
// at the tile it had reached.
#include "game_hooks_internal.h"
#include "flying_tiles.h"
#include "src/overlord.h"
#include "src/sprite.h"

enum {
  kMaxPatterns = 31,
  kLayouts = 2,
  kMaxTiles = 22,
  kTableBytes = 4096,
  kMirroredBit = 0x40,
  kPressTicks = 2,
  kLookTicks = 18,
  kVendoredWait = 0xe0,
  kHollowTile = 6,
  kPressSound = 0x25,
  kFlyingTileSprite = 0x94,
  kSpriteSlots = 16,
  kSlotsKeptFree = 1,
};

static uint8 g_bytes[kTableBytes];
static FlyingTileLayout g_layouts[kMaxPatterns][kLayouts];
static int g_patterns;
static uint32 g_allowed;

static int ReadLayout(const uint8 *src, int left, FlyingTileLayout *out) {
  int count = left > 0 ? src[0] : 0;
  if (count < 1 || count > kMaxTiles || left < 1 + count * 2)
    return 0;
  *out = (FlyingTileLayout){.count = (uint8)count, .cells = src + 1, .waits = src + 1 + count};
  for (int i = 0; i < count; i++) {
    out->width = (uint8)clampi((out->cells[i] & 0xf) + 1, out->width, 16);
    out->height = (uint8)clampi((out->cells[i] >> 4) + 1, out->height, 16);
  }
  return 1 + count * 2;
}

// |bytes|: for each pattern its wide and its narrow layout, each a count, the cells and the waits.
// |allowed|: a bit per pattern the player may meet. Returns the patterns read, 0 for a bad table.
EMSCRIPTEN_KEEPALIVE
int WasmSetFlyingTiles(const uint8 *bytes, int size, uint32 allowed) {
  g_patterns = 0;
  if (bytes == NULL || size <= 0 || size > kTableBytes)
    return 0;
  memcpy(g_bytes, bytes, (size_t)size);
  int at = 0, read = 0;
  for (; at < size && read < kMaxPatterns * kLayouts; read++) {
    int used = ReadLayout(g_bytes + at, size - at, &g_layouts[read / kLayouts][read % kLayouts]);
    if (used == 0)
      return 0;
    at += used;
  }
  if (at != size || read % kLayouts != 0)
    return 0;
  g_patterns = read / kLayouts;
  g_allowed = allowed & ((1u << g_patterns) - 1);
  return g_patterns;
}

static int PickPattern(int last) {
  uint32 pool = g_allowed;
  if (last >= 0 && last < kMaxPatterns && (pool & ~(1u << last)))
    pool &= ~(1u << last);
  int count = __builtin_popcount(pool);
  if (count == 0)
    return -1;
  int skip = count > 1 ? GetRandomNumber() % count : 0;
  while (skip-- > 0)
    pool &= pool - 1;
  return __builtin_ctz(pool);
}

static bool StartPattern(int k) {
  int pattern = PickPattern((overlord_offset_sprite_pos[k] >> 8) - 1);
  if (pattern < 0)
    return false;
  for (int layout = 0; layout < kLayouts; layout++) {
    FlyingTileSpot spot;
    if (!FlyingTiles_FindSpot(k, &g_layouts[pattern][layout], &spot))
      continue;
    overlord_gen3[k] = (uint8)(1 + pattern * kLayouts + layout) | (spot.mirrored ? kMirroredBit : 0);
    overlord_offset_sprite_pos[k] = (uint16)((pattern + 1) << 8 | spot.y << 4 | spot.x);
    return true;
  }
  return false;
}

static bool HandBack(int k, int hollows) {
  overlord_gen1[k] = (uint8)clampi(overlord_gen1[k] - hollows, 0, kMaxTiles - 1);
  overlord_gen2[k] = kVendoredWait;
  overlord_gen3[k] = 0;
  return false;
}

static void PressHollow(int k, uint8 cell) {
  int x = overlord_x_hi[k] << 8 | (cell & 0xf) << 4;
  int y = overlord_y_hi[k] << 8 | (cell & 0xf0);
  Dungeon_UpdateTileMapWithCommonTile(x, y, kHollowTile);
  sound_effect_2 = kPressSound;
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

static bool RaiseTile(int k, uint8 cell) {
  if (SlotsAreShort())
    return false;
  uint8 step = overlord_gen1[k];
  overlord_gen1[k] = 0;
  int j = TileRoom_SpawnTile(k);
  overlord_gen1[k] = step;
  if (j < 0)
    return false;
  sprite_x_lo[j] = (uint8)(cell << 4);
  sprite_y_lo[j] = (cell & 0xf0) - 8;
  return true;
}

static void RunStep(int k, const FlyingTileLayout *layout, const FlyingTileSpot *spot) {
  int step = overlord_gen1[k], tile = step - layout->count;
  uint8 cell = FlyingTiles_CellAt(layout, spot, tile < 0 ? step : tile);
  if (tile < 0) {
    PressHollow(k, cell);
    overlord_gen2[k] = tile == -1 ? kLookTicks : kPressTicks;
  } else {
    if (!RaiseTile(k, cell))
      return;
    if (tile + 1 == layout->count)
      overlord_type[k] = 0;
    else
      overlord_gen2[k] = layout->waits[tile + 1];
  }
  overlord_gen1[k]++;
}

bool GameHook_FlyingTiles(int k) {
  bool on = (enhanced_features2 & kFlyingTiles_Gate) && g_patterns > 0;
  if (overlord_gen3[k] == 0) {
    bool entering = overlord_gen1[k] == 0 && overlord_gen2[k] == 0;
    if (!on || !entering || !StartPattern(k))
      return false;
  }
  int index = (overlord_gen3[k] & ~kMirroredBit) - 1;
  if (!on || index >= g_patterns * kLayouts)
    return HandBack(k, index < g_patterns * kLayouts ? g_layouts[index / kLayouts][index % kLayouts].count : 0);
  if (overlord_gen2[k] != 0) {
    overlord_gen2[k] -= frame_counter & 1;
    return true;
  }
  uint8 place = (uint8)overlord_offset_sprite_pos[k];
  FlyingTileSpot spot = {place & 0xf, place >> 4, (overlord_gen3[k] & kMirroredBit) != 0};
  RunStep(k, &g_layouts[index / kLayouts][index % kLayouts], &spot);
  return true;
}
