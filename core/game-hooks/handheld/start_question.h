/* @layer core-game-hooks @kind native */
// The questions the start menu's own screen asks beside the game's: how to play, and where to go on.
#ifndef HANDHELD_START_QUESTION_H
#define HANDHELD_START_QUESTION_H

#include "src/types.h"

/** An answer was given on that screen. True when the question was one of these. Call site: Module1B_SpawnSelect (messaging.c). */
bool GameHook_StartQuestionAnswered(void);

/** Shows line |message| on a black screen, as the start menu does. */
void StartQuestion_Open(int message);

/** Asks once, after the first logo, whether to play alone or together. True while it opens. Call site: Module00_Intro (ending.c). */
bool GameHook_AsksHowToPlay(void);

/** True while that question is on the screen. */
bool ChoiceScreen_IsAsking(void);

bool ChoiceScreen_Answered(void);

#endif  // HANDHELD_START_QUESTION_H
