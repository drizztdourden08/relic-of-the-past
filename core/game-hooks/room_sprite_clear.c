/* @layer core-game-hooks @kind native */
// Clear the old room's enemies when the next room brings other enemy sheets
// (kFeatures4_ClearOldRoomEnemies).
//
// A room change keeps the enemies of the room being left on screen while the view moves
// (Dungeon_CacheTransSprites, then ExecuteCachedSprites each frame). The four enemy sheets in VRAM
// are replaced during that same move, so an enemy whose sheet goes away is drawn from the new one.
//
// The rule: when the sprites are reset for the next room and a sheet is about to change, the old
// ones are not kept. A change that brings the same sheets keeps them, as the game does.
//
// Nothing is stored here. The next room's sheets are already unpacked in WRAM at the reset, in
// every kind of room change, so they are compared with the ones VRAM holds.
#include "game_hooks_internal.h"

enum {
  kSheetCount = 4,
  kTilesPerSheet = 64,
  kSheetBytes = 0x600,
  kTileBytes = 24,
  kTileWords = 16,
  kPlaneRows = 8,
  kNextSheets = 0x7800,
  kSpriteSheetVram = 0x5000,
};

// The sheets LoadNewSpriteGFXSet unpacks with the upper half of the palette, in the last slot only.
static bool UsesUpperColors(int slot) {
  if (slot != kSheetCount - 1)
    return false;
  uint8 sheet = sprite_gfx_subset_3;
  return sheet == 0x52 || sheet == 0x53 || sheet == 0x5a || sheet == 0x5b;
}

// One tile: 16 bytes of planes 0 and 1, then 8 bytes of plane 2. Plane 3 is empty, or set wherever
// the pixel is not transparent.
static bool TileIsInVram(const uint8 *src, const uint16 *vram, bool upper) {
  for (int row = 0; row < kPlaneRows; row++) {
    uint8 plane0 = src[row * 2], plane1 = src[row * 2 + 1], plane2 = src[kPlaneRows * 2 + row];
    uint8 plane3 = upper ? plane0 | plane1 | plane2 : 0;
    if (vram[row] != (plane0 | plane1 << 8) || vram[kPlaneRows + row] != (plane2 | plane3 << 8))
      return false;
  }
  return true;
}

static bool SheetsAreInVram(void) {
  for (int slot = 0; slot < kSheetCount; slot++) {
    const uint8 *src = &g_ram[kNextSheets + slot * kSheetBytes];
    const uint16 *vram = &g_zenv.vram[kSpriteSheetVram + slot * kTilesPerSheet * kTileWords];
    bool upper = UsesUpperColors(slot);
    for (int tile = 0; tile < kTilesPerSheet; tile++)
      if (!TileIsInVram(src + tile * kTileBytes, vram + tile * kTileWords, upper))
        return false;
  }
  return true;
}

bool GameHook_ClearsOldRoomSprites(void) {
  if (!(enhanced_features4 & kFeatures4_ClearOldRoomEnemies) || !player_is_indoors)
    return false;
  if (SheetsAreInVram())
    return false;
  alt_sprites_flag = 0;
  return true;
}
