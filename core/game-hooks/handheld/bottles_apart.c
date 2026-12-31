/* @layer core-game-hooks @kind native */
// Four bottles in the game's own item menu, each with a cell of its own. The engine's port has such a
// menu of 24 cells. Its shovel cell hands the shovel back to a Link who has traded it for the flute;
// here a cell shows what Link holds, unless a seed or a rule of the game lets him keep both.
#include "handheld.h"
#include "menus.h"

#include "game_hooks_internal.h"
#include "shared_slots.h"
#include "src/hud.h"

#define kInventoryOrder (g_ram + 0x225)  // hud_inventory_order (features.h)

enum { kValue_Shovel = 1,
       kValue_Flute = 2,
       kCells = 24,
       kOwnCells = 20 };

static uint8 g_order[kCells];

bool GameHook_BottlesApart(void) {
  return Handheld(kHandheld_BottlesApart) && !HostMenu_Allowed();
}

uint8 GameHook_SplitCellValue(uint8 cell, uint8 value) {
  if (!GameHook_BottlesApart())
    return value;
  if (cell == kHudItem_Shovel)
    return GameHook_SharedCellHeld(cell, link_item_flute == kValue_Shovel) ? kValue_Shovel : 0;
  if (cell != kHudItem_Flute)
    return value;
  if (!GameHook_SharedCellHeld(cell, link_item_flute >= kValue_Flute))
    return 0;
  return value < kValue_Flute ? kValue_Flute : value;
}

// An order the player has made fits only the menu he made it in: the one with 20 cells holds no bottle's own
// number, the one with 24 holds all four.
static bool FitsMenu(const uint8 *order, bool apart) {
  int single = 0;
  for (int i = 0; i < (apart ? kCells : kOwnCells); i++) single += order[i] >= kHudItem_Bottle1;
  return single == (apart ? kCells - kOwnCells : 0);
}

uint8 *GameHook_InventoryOrder(void) {
  static const uint8 kGrid[kCells] = {1, 2, 3, 4, 5, 21, 6, 7, 8, 9, 10, 22, 11, 12, 13, 14, 15, 23, 16, 17, 18, 19, 20, 24};
  uint8 *own = kInventoryOrder;
  bool apart = GameHook_BottlesApart();
  if (own[0] != 0 && FitsMenu(own, apart))
    return own;
  if (apart) memcpy(g_order, kGrid, sizeof(g_order));
  else memset(g_order, 0, sizeof(g_order));
  return g_order;
}

void GameHook_KeepInventoryOrder(void) {
  const uint8 *order = GameHook_InventoryOrder();
  if (order == kInventoryOrder)
    return;
  for (int i = 0; i < kCells; i++) kInventoryOrder[i] = order[0] ? order[i] : i + 1;
}
