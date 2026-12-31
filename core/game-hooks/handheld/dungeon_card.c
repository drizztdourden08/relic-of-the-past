/* @layer core-game-hooks @kind native */
// A card with the name of the dungeon as Link enters it. The extra dungeon brings its own card from the
// cartridge (GbaAlttp_ShowNameCard), so it has none here.
#include "handheld.h"
#include "menus.h"
#include "saving.h"

#include "dev_teleport.h"
#include "game_hooks_internal.h"
#include "src/messaging.h"

enum { kPalaces = 14,
       kNone = 0xff };

// The place of a dungeon's card among the lines, by half its palace number. The order of the cards is
// that of packages/asset-extraction/src/text/data/handheld-menu-lines/dungeon-cards.constants.ts.
// The castle and its tower have none, as in the cartridge's own table.
static const uint8 kCardOfPalace[kPalaces] = {kNone, kNone, 0, 1, kNone, 4, 3, 8, 5, 7, 2, 6, 9, 10};

void GameHook_ShowDungeonCard(void) {
  int palace = BYTE(cur_palace_index_x2) >> 1;
  bool is_free = main_module_index == MODULE_DUNGEON && submodule_index == 0 && !DevTeleport_IsLoading();
  if (!Handheld(kHandheld_DungeonNames) || !is_free || palace >= kPalaces || kCardOfPalace[palace] == kNone)
    return;
  int line = kSaveMenuLine_Cards + kCardOfPalace[palace];
  if (!DialogueLineExists(line))
    return;
  dialogue_message_index = (uint16)line;
  Main_ShowTextMessage();
}
