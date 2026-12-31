/* @layer core-game-hooks @kind native */
#include "handheld.h"
#include "saving.h"
#include "start_question.h"

#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "src/messaging.h"

enum { kModule_StartMenu = 27 };

void StartQuestion_Open(int message) {
  dialogue_message_index = (uint16)message;
  Main_ShowTextMessage();
  Dungeon_LoadPalettes();
  INIDISP_copy = 15;
  TM_copy = 4;
  TS_copy = 0;
  main_module_index = kModule_StartMenu;
}

bool GameHook_StartQuestionAnswered(void) {
  return ChoiceScreen_Answered() || NewGameOffer_Answered() || SavedPlace_Answered();
}

bool GameHook_AsksBeforeStart(void) {
  return NewGameOffer_Asks() || SavedPlace_Asks();
}

bool GameHook_StartQuestionWaits(void) {
  return NewGameOffer_Waits();
}
