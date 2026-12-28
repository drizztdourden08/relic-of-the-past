/* @layer core-game-hooks @kind native */
// The run clock's surface inside the hooks (run_clock.c). FrameEnd is called once per game
// frame; Event from the event recorder, before the ledger's own gate; NewFile from the new-file
// seam; Death from the game-over report. Every one returns at once while the clock is off.
#ifndef GAME_HOOKS_RUN_CLOCK_H
#define GAME_HOOKS_RUN_CLOCK_H

#include "src/types.h"

bool RunClock_On(void);
void RunClock_FrameEnd(void);
void RunClock_Event(int id);
void RunClock_NewFile(void);
void RunClock_Death(void);

#endif
