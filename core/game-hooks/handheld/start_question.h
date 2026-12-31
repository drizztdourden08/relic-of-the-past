/* @layer core-game-hooks @kind native */
// The questions the start menu's own screen asks beside the game's: how to play, and where to go on.
#ifndef HANDHELD_START_QUESTION_H
#define HANDHELD_START_QUESTION_H

#include "src/types.h"

/** A file is entered: true when a question comes first. Call site: Module05_LoadFile (misc.c). */
bool GameHook_AsksBeforeStart(void);

/** True while the app still works on an answer. Call site: Module1B_SpawnSelect (messaging.c). */
bool GameHook_StartQuestionWaits(void);

/** An answer was given on that screen. True when the question was one of these. Call site: Module1B_SpawnSelect (messaging.c). */
bool GameHook_StartQuestionAnswered(void);

/** Shows line |message| on a black screen, as the start menu does. */
void StartQuestion_Open(int message);

/** Asks once, after the first logo, whether to play alone or together. True while it opens. Call site: Module00_Intro (ending.c). */
bool GameHook_AsksHowToPlay(void);

/** True while that question is on the screen. */
bool ChoiceScreen_IsAsking(void);

bool ChoiceScreen_Answered(void);

/** Continue, or a new game on a file that has beaten the extra dungeon (new_game_offer.c). */
bool NewGameOffer_Asks(void);
// What a page of the host shows of the offer.
typedef enum OfferPage {
  kOfferPage_None,
  kOfferPage_Question,
  kOfferPage_Waits,  // the question stays on screen while the copy is written, and takes no answer
  kOfferPage_Refused,
} OfferPage;
OfferPage NewGameOffer_Page(void);
bool NewGameOffer_Answered(void);
bool NewGameOffer_Waits(void);

/** True while that question, or the wait after it, is on the screen. */
bool NewGameOffer_IsAsking(void);

#endif  // HANDHELD_START_QUESTION_H
