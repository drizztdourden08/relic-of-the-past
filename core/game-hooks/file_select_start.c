/* @layer core-game-hooks @kind native */
// What the host's file select shows of the questions before a game starts, and how a pointer picks a line.
// See file_select_host.h.
#include "game_hooks_internal.h"
#include "src/messaging.h"
#include "handheld/saving.h"
#include "handheld/start_question.h"

static bool ThreePlaces(void) {
  int message = dialogue_message_index;
  return message == 0x185 || (message >= 6 && message <= 8);
}

// How many places to start there are, with the bits that say what else is asked.
uint8 FileSelectHost_StartLines(void) {
  switch (NewGameOffer_Page()) {
    case kOfferPage_Question:
    case kOfferPage_Waits: return kAsksNewGame | 2;
    case kOfferPage_Refused: return kNoCopy | 1;
    default: break;
  }
  if (SavedPlace_IsAsking()) return kAsksSaved | 2;
  return ThreePlaces() ? 3 : 2;
}

static int LinesOpen(void) {
  switch (NewGameOffer_Page()) {
    case kOfferPage_Waits: return 0;
    case kOfferPage_Refused: return 1;
    default: return ThreePlaces() ? 3 : 2;
  }
}

static void PointAtPlace(int place) {
  if (place == choice_in_multiselect_box) return;
  bool three = ThreePlaces();
  choice_in_multiselect_box = (uint8)place;
  dialogue_message_index = (uint16)(place + (three ? 6 : 9));
  Text_LoadCharacterBuffer();
  Text_InitVwfState();
}

int FileSelectHost_PointAtStart(int line) {
  if (line >= LinesOpen()) return 0;
  PointAtPlace(line);
  return 1;
}
