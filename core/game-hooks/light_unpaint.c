/* @layer core-game-hooks @kind native */
// Takes the painted shadows out of the tile memory for the draw of one frame (light_unpaint.h).
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "light_unpaint.h"
#include "light_unpaint_map.h"

enum {
  kTileWords = 16,
  kGroundTiles = 1024,
  // The enemies' half of the sprite tiles, the only one with a shadow inside a picture.
  kSpriteTiles = 256,
  kTiles = kGroundTiles + kSpriteTiles,
  kVramMask = 0x7fff,
  kUndo_Max = 256,
  kOverlayBridgeShade = 0x94,
  kLayerOverlay = 1,
  kDarkWorldBit = 0x40,
  kSmithyRoom = 0x121,
};

typedef struct Undo {
  uint16 address;
  uint16 words[kTileWords];
} Undo;

static uint16 s_seen[kTiles][kTileWords];
// The row of kUnpaintTiles and one for the picture in s_seen, or 0 for a tile without a shadow.
static uint8 s_row[kTiles];
static uint8 s_area;
static bool s_is_new_area;
static Undo s_undo[kUndo_Max];
static int s_undo_count;
static bool s_hides_layer;
static uint8 s_kept_screens;
static uint16 s_without[kGroundTiles * kTileWords];

static uint32 HashOf(const uint16 *words) {
  uint32 hash = 0x811c9dc5;
  for (int y = 0; y < 8; y++) {
    const uint16 low = words[y], high = words[y + 8];
    for (int bit = 7; bit >= 0; bit--) {
      const uint32 color = (low >> bit & 1) | (low >> (bit + 8) & 1) << 1 | (high >> bit & 1) << 2 | (high >> (bit + 8) & 1) << 3;
      hash = (hash ^ (color + 1)) * 0x01000193;
    }
  }
  return hash;
}

// On the mountain the white of the clouds is a plain square, the same picture as a square of shade elsewhere.
static bool IsCloud(const uint16 *words) {
  const uint8 place = s_area & ~kDarkWorldBit;
  if (player_is_indoors || (place != 3 && place != 5 && place != 7)) return false;
  for (int y = 0; y < kTileWords; y++) {
    const uint8 low = (uint8)words[y], high = (uint8)(words[y] >> 8);
    if (words[y] != words[y & 8] || (low != 0 && low != 0xff) || (high != 0 && high != 0xff)) return false;
  }
  return true;
}

static bool IsHere(const UnpaintTile *tile) { return tile->area == 0 || tile->area == s_area; }

static uint8 RowOf(const uint16 *words, int groups) {
  const uint32 hash = HashOf(words);
  for (int i = 0; i < kUnpaintTiles_Count; i++)
    if (kUnpaintTiles[i].hash == hash && (kUnpaintTiles[i].group & groups) && IsHere(&kUnpaintTiles[i])) return (uint8)(i + 1);
  return 0;
}

// Each plane of a row is one byte: the low byte of the first word holds plane 0, the high byte plane 1.
static uint16 Repaint(uint16 word, uint8 shadow, int planes) {
  const uint16 set = (uint16)((planes & 1 ? shadow : 0) | (planes & 2 ? shadow << 8 : 0));
  return (uint16)((word & ~(shadow | shadow << 8)) | set);
}

static void Unpaint(uint16 *words, uint16 address, const UnpaintTile *tile) {
  if (s_undo_count == kUndo_Max) return;
  Undo *undo = &s_undo[s_undo_count++];
  undo->address = address;
  memcpy(undo->words, words, sizeof(undo->words));
  const UnpaintTile *end = kUnpaintTiles + kUnpaintTiles_Count;
  for (const UnpaintTile *row = tile; row < end && row->hash == tile->hash; row++) {
    for (int y = 0; y < 8; y++) {
      words[y] = Repaint(words[y], row->rows[y], row->color);
      words[y + 8] = Repaint(words[y + 8], row->rows[y], row->color >> 2);
    }
  }
}

static void UnpaintAll(Ppu *ppu, int first, int count, int start, int groups) {
  // Behind a clear pixel there is no ground where the backdrop is black: the sky around the pyramid.
  const bool can_clear = groups == kUnpaint_Sprites || ppu->cgram[0] != 0;
  for (int i = 0; i < count; i++) {
    const uint16 address = (uint16)((start + i * kTileWords) & kVramMask);
    uint16 *words = &ppu->vram[address];
    const int tile = first + i;
    if (s_is_new_area || memcmp(s_seen[tile], words, sizeof(s_seen[tile])) != 0) {
      memcpy(s_seen[tile], words, sizeof(s_seen[tile]));
      s_row[tile] = IsCloud(words) ? 0 : RowOf(words, groups);
    }
    if (s_row[tile] == 0) continue;
    const UnpaintTile *found = &kUnpaintTiles[s_row[tile] - 1];
    if (found->color != 0 || can_clear) Unpaint(words, address, found);
  }
}

// The place below the wooden bridge has its shade on a layer of its own, laid half over the ground.
static void HideBridgeShade(Ppu *ppu) {
  s_hides_layer = !player_is_indoors && BYTE(overlay_index) == kOverlayBridgeShade;
  if (!s_hides_layer) return;
  s_kept_screens = ppu->screenEnabled[1];
  ppu->screenEnabled[1] = s_kept_screens & ~kLayerOverlay;
}

// Rooms hold no shadow on their floor, and one of the outdoor tiles is a plain square that a room may use
// for something else, so the ground is looked at outdoors only.
void LightUnpaint_Begin(Ppu *ppu, bool ground) {
  s_undo_count = 0;
  HideBridgeShade(ppu);
  const uint8 area = BYTE(overworld_area_index);
  s_is_new_area = area != s_area;
  s_area = area;
  if (ground && !player_is_indoors) LightUnpaintMap_Begin(ppu, area);
  if (ground && !player_is_indoors) UnpaintAll(ppu, 0, kGroundTiles, ppu->bgLayer[1].tileAdr, kUnpaint_All & ~kUnpaint_Sprites);
  UnpaintAll(ppu, kGroundTiles, kSpriteTiles, ppu->objTileAdr2, kUnpaint_All & kUnpaint_Sprites);
}

void LightUnpaint_Fire(Ppu *ppu) {
  // The forge already animates its coals. Its fire pass lights the existing art.
  if (player_is_indoors && dungeon_room_index != kSmithyRoom) UnpaintAll(ppu, 0, kGroundTiles, ppu->bgLayer[1].tileAdr, kUnpaint_Fire);
}

void LightUnpaint_End(Ppu *ppu) {
  LightUnpaintMap_End(ppu);
  if (s_hides_layer) ppu->screenEnabled[1] = s_kept_screens;
  s_hides_layer = false;
  while (s_undo_count > 0) {
    const Undo *undo = &s_undo[--s_undo_count];
    memcpy(&ppu->vram[undo->address], undo->words, sizeof(undo->words));
  }
}

// The outdoor ground tiles as the light draws them, so that the host does not take a painted shadow for a part
// of the tree above it. The host still knows a tile by its original picture. 0 while nothing is recorded.
EMSCRIPTEN_KEEPALIVE
int WasmLightTilesWithoutShadows(void) {
  if (!(g_light_scene_flags & kLightScene_Record) || player_is_indoors) return 0;
  Ppu *ppu = g_zenv.ppu;
  LightUnpaint_Begin(ppu, true);
  for (int i = 0; i < kGroundTiles * kTileWords; i++)
    s_without[i] = ppu->vram[(ppu->bgLayer[1].tileAdr + i) & kVramMask];
  LightUnpaint_End(ppu);
  return (int)(uintptr_t)s_without;
}
