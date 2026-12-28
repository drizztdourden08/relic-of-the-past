/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "src/sprite.h"

enum {
  kForeignSlot = 0,
  kForeignCrystalX = 96,
  kForeignCrystalY = 352,
  kCrystalScreenY = 48,
  kCrystalLeftOfLink = 25,
  kMaidenInCrystalX = 24,
  kMaidenInCrystalY = 28,
  kRoomMask = 0x1ff,
};

static bool ForeignScene(void) {
  return (enhanced_features3 & kFeatures3_PrizeShuffle) != 0 && !GameHook_DungeonHoldsCrystal();
}

int GameHook_CrystalCutsceneSlot(int vanilla_slot) {
  return ForeignScene() ? kForeignSlot : vanilla_slot;
}

void GameHook_PlaceCrystalScene(int maiden) {
  if (!ForeignScene()) return;
  uint16 crystal_x = (link_x_coord & ~kRoomMask) + kForeignCrystalX;
  uint16 crystal_y = (link_y_coord & ~kRoomMask) + kForeignCrystalY;
  dung_floor_x_offs = crystal_x + kCrystalLeftOfLink - link_x_coord;
  dung_floor_y_offs = crystal_y - kCrystalScreenY - BG2VOFS_copy2;
  Sprite_SetX(maiden, crystal_x + kMaidenInCrystalX);
  Sprite_SetY(maiden, crystal_y + kMaidenInCrystalY);
}

void GameHook_ForeignSceneEnds(void) {
  if ((enhanced_features3 & kFeatures3_PrizeShuffle) == 0 || !palette_swap_flag) return;
  Palette_RevertTranslucencySwap();
}
