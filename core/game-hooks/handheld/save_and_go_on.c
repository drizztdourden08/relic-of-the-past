/* @layer core-game-hooks @kind native */
// The save menu with a line between its two: save, and play on. The new line is only there when
// the loaded language has the text.
#include "handheld.h"
#include "saving.h"

#include "game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/messaging.h"

enum {
  kLine_GoOn,
  kLine_Save,
  kLine_Quit,
  kSound_Saved = 0x1b,
  kSound_Refused = 0x3c,
};

static bool HasThreeLines(void) {
  return Handheld(kHandheld_SaveWhilePlaying) && DialogueLineExists(kSaveMenuLine_Menu);
}

void GameHook_PickSaveMenuText(void) {
  if (HasThreeLines())
    dialogue_message_index = kSaveMenuLine_Menu;
}

// A file that has not begun yet is not written, as in the original.
static void SaveNow(void) {
  if (!sram_progress_indicator) {
    sound_effect_1 = kSound_Refused;
    return;
  }
  if (player_is_indoors)
    Dungeon_FlagRoomData_Quadrants();
  SaveDungeonKeys();
  SavedPlace_Note();
  SaveGameFile();
  sound_effect_2 = kSound_Saved;
}

void GameHook_SaveMenuChoice(void) {
  if (HasThreeLines() && choice_in_multiselect_box == kLine_Save) {
    SaveNow();
    choice_in_multiselect_box = kLine_GoOn;
  }
  if (choice_in_multiselect_box)
    SavedPlace_Note();
}
