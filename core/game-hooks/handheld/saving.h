/* @layer core-game-hooks @kind native */
// Saving the way the handheld version does it: the save menu that lets Link play on, the start at
// the saved place, and a number of tries that only a death raises. All off is the original game.
#ifndef HANDHELD_SAVING_H
#define HANDHELD_SAVING_H

#include "src/types.h"

// This project's own lines, at a place of their own behind the 397 of the game
// (packages/asset-extraction/src/text/data/save-menu-lines).
enum {
  kSaveMenuLine_Menu = 397 + 100,
  kSaveMenuLine_Start,
  kSaveMenuLine_Choice,
  kSaveMenuLine_NewGame,
  kSaveMenuLine_NotKept,
  kSaveMenuLine_Cards,
};

/** The save menu opens: its text with three lines. Call site: DisplaySelectMenu (messaging.c). */
void GameHook_PickSaveMenuText(void);

/** A line of the save menu was chosen. Call site: Module0E_0B_SaveMenu (messaging.c). */
void GameHook_SaveMenuChoice(void);

/** Link's try was counted, or not. Call site: Death_Func15 (messaging.c). */
void GameHook_QuitCounted(bool count_as_death);

/** Notes where Link stands, for the file that is about to be written. */
void SavedPlace_Note(void);

/** Asks where to start. True when it does. */
bool SavedPlace_Asks(void);

/** True while the question is on the screen. For the host's own start menu. */
bool SavedPlace_IsAsking(void);

/** The answer to that question. True when it was one. */
bool SavedPlace_Answered(void);

/** True when Link stands at a saved spot as the picture opens, so he does not step out of a door. Call site: OpenSpotlight_Next2 (overworld.c). */
bool GameHook_ArrivesStanding(void);

#endif  // HANDHELD_SAVING_H
