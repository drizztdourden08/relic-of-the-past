/* @layer core-game-hooks @kind native */
#include "eaten_shield.h"

#include "gba_alttp.h"
#include "handheld.h"
#include "save_bytes.h"
#include "src/variables.h"

enum { kEatenBit = 0x80 };

bool EatenShield_ShopOpen(void) {
  return GbaAlttp_IsAvailable() && (GbaAlttp_IsExtraDungeonEnabled() || Handheld(kHandheld_MirrorShieldShop) != 0);
}

bool EatenShield_IsGone(void) {
  return EatenShield_ShopOpen() && (g_ram[SRM_RIDDLE_BASKET] & kEatenBit) != 0;
}

void EatenShield_SetGone(bool gone) {
  if (!EatenShield_ShopOpen())
    return;
  uint8 rest = g_ram[SRM_RIDDLE_BASKET] & ~kEatenBit;
  g_ram[SRM_RIDDLE_BASKET] = gone ? rest | kEatenBit : rest;
}
