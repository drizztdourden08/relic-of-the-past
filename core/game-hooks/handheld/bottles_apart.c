/* @layer core-game-hooks @kind native */
// Four bottles in the game's own item menu, each with a cell of its own. The engine's port has such a
// menu of 24 cells. Its shovel cell hands the shovel back to a Link who has traded it for the flute;
// here a cell shows what Link holds, unless a seed or a rule of the game lets him keep both.
#include "handheld.h"
#include "menus.h"

#include "game_hooks_internal.h"
#include "shared_slots.h"
#include "src/hud.h"

enum { kValue_Shovel = 1,
       kValue_Flute = 2 };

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
