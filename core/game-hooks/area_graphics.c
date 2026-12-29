/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "area_graphics.h"
#include "src/load_gfx.h"

enum {
  kOverlayRain = 0x9f,
  kOverlayPlain = 0x96,
  kOverlayLightMountain = 0x95,
  kOverlayDarkMountain = 0x9c,
  kSubmoduleScrollSprites = 4,
  kSubmoduleFadeOverlay = 14,
  kSubmoduleFadeSprites = 18,
  kFirstSpecialScreen = 0x80,
  kScreenMire = 0x70,
  kDarkWorldBit = 0x40,
  kMireOpenBit = 0x20,
  kStageAfterRain = 2,
  kMountainSheets = 0x58,
  kPlainSheets = 0x5a,
  kSpriteBackdrop = 32,
  kBlendRain = 0x72,
  kBlendLightning = 0x32,
  kBlendMountain = 0x20,
};

static bool GateOpen(void) {
  return (enhanced_features2 & kFeatures2_MountainGraphics) != 0;
}

static bool IsMountain(uint8 screen) {
  uint8 place = screen & ~kDarkWorldBit;
  return place == 3 || place == 5 || place == 7;
}

static uint8 PaletteModeOf(uint8 screen) {
  return (IsMountain(screen) ? 2 : 0) + ((screen & kDarkWorldBit) ? 1 : 0);
}

static uint8 OverlayOf(uint8 screen) {
  if (screen >= kFirstSpecialScreen || !(screen & 0x3f)) return BYTE(overlay_index);
  if (IsMountain(screen)) return (screen & kDarkWorldBit) ? kOverlayDarkMountain : kOverlayLightMountain;
  if (screen == kScreenMire)
    return (save_ow_event_info[kScreenMire] & kMireOpenBit) ? kOverlayDarkMountain : kOverlayRain;
  return sram_progress_indicator < kStageAfterRain ? kOverlayRain : kOverlayPlain;
}

static void LoadFixedColorAndScroll(void) {
  uint8 screens = TS_copy;
  uint16 background = main_palette_buffer[0], sprites = main_palette_buffer[kSpriteBackdrop];
  Overworld_SetFixedColAndScroll();
  TS_copy = screens;
  main_palette_buffer[0] = background;
  main_palette_buffer[kSpriteBackdrop] = sprites;
}

static void ClearRainBlend(void) {
  uint8 overlay = BYTE(overlay_index);
  if (overlay != kOverlayLightMountain && overlay != kOverlayDarkMountain) return;
  if (CGADSUB_copy != kBlendRain && CGADSUB_copy != kBlendLightning) return;
  CGADSUB_copy = kBlendMountain;
  BG1HOFS_copy2 = BG2HOFS_copy2;
  BG1VOFS_copy2 = BG2VOFS_copy2;
}

bool GameHook_RainMayRun(void) {
  if (!GateOpen() || BYTE(overlay_index) == kOverlayRain) return true;
  ClearRainBlend();
  return false;
}

void GameHook_AreaSpriteTables(void) {
  if (GateOpen()) Sprite_LoadGraphicsProperties_light_world_only();
}

bool GameHook_AreaNeedsFade(void) {
  return GateOpen() && OverlayOf(BYTE(overworld_screen_index)) != BYTE(overlay_index);
}

void GameHook_AreaFadeLoad(void) {
  uint8 screen = BYTE(overworld_screen_index);
  if (!GateOpen() || submodule_index != kSubmoduleFadeOverlay) return;
  if (overworld_palette_mode == PaletteModeOf(screen)) return;
  DecompressAnimatedOverworldTiles(IsMountain(screen) ? kMountainSheets : kPlainSheets);
  overworld_palette_mode = PaletteModeOf(screen);
  overworld_palette_aux_or_main = 0;
  Palette_Load_OWBGMain();
  LoadFixedColorAndScroll();
}

void GameHook_AreaScrollLoad(void) {
  if (!GateOpen() || !IsMountain(BYTE(overworld_screen_index))) return;
  if (submodule_index == kSubmoduleFadeSprites || submodule_index == kSubmoduleScrollSprites) LoadFixedColorAndScroll();
}
