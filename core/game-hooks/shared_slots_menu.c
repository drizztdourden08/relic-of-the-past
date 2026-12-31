/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "handheld/keep_both.h"

enum {
  kFirstSilverBow = 3,
  kSfx_Cursor = 32,
  kCursorShown = 16,
  kMenuColumns = 32,
  kMarkColumn = 28,
  kMarkRow = 6,
  kTile_LetterA_Top = 0xA4F0,
  kTile_LetterA_Bottom = 0x24F2,
};

bool GameHook_SharedCellHeld(uint8 hud_item, bool vanilla_held) {
  if (!SharedSlot_KeepsBoth(hud_item)) return vanilla_held;
  return (GameHook_SharedSlotsHeld() & (hud_item == kHudItem_Shovel ? kShared_Shovel : kShared_Flute)) != 0;
}

static bool SwapItem(uint8 hud_item) {
  switch (hud_item) {
    case kHudItem_Bow: return GameHook_SetSharedSlot(hud_item, link_item_bow >= kFirstSilverBow ? 1 : 2);
    case kHudItem_Boomerang: return GameHook_SetSharedSlot(hud_item, link_item_boomerang == 1 ? 2 : 1);
    case kHudItem_Mushroom: return GameHook_SetSharedSlot(hud_item, link_item_mushroom == 1 ? 2 : 1);
    case kHudItem_Flute: return GameHook_SetSharedSlot(hud_item, link_item_flute == 1 ? 2 : 1);
    default: return false;
  }
}

static bool HoldsBoth(uint8 pair) {
  return (GameHook_SharedSlotsHeld() & pair) == pair;
}

static bool CanSwap(uint8 hud_item) {
  switch (hud_item) {
    case kHudItem_Bow: return HoldsBoth(kShared_BothBows);
    case kHudItem_Boomerang: return HoldsBoth(kShared_BlueBoomerang | kShared_RedBoomerang);
    case kHudItem_Mushroom: return HoldsBoth(kShared_Mushroom | kShared_Powder);
    case kHudItem_Flute: return HoldsBoth(kShared_Shovel | kShared_Flute);
    default: return false;
  }
}

void GameHook_MarkSwappableItem(uint16 *menu) {
  if (!SharedSlot_KeepsBoth(hud_cur_item) || !CanSwap(hud_cur_item)) return;
  menu[kMarkColumn + kMarkRow * kMenuColumns] = kTile_LetterA_Top;
  menu[kMarkColumn + (kMarkRow + 1) * kMenuColumns] = kTile_LetterA_Bottom;
}

static bool SwapPressed(void) {
  bool reorders = (enhanced_features0 & kFeatures0_InventoryReorder) != 0;
  return (filtered_joypad_L & kJoypadL_A) != 0 || (!reorders && (filtered_joypad_H & kJoypadH_Y) != 0);
}

void GameHook_MenuSwapsSharedSlot(void) {
  if (!SharedSlot_KeepsBoth(hud_cur_item) || !SwapPressed() || !SwapItem(hud_cur_item)) return;
  timer_for_flashing_circle = kCursorShown;
  sound_effect_2 = kSfx_Cursor;
}
