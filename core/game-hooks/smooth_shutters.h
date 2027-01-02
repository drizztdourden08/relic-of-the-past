/* @layer core-game-hooks @kind native */
// Shutters that slide shut in four steps (smooth_shutters.c).
#ifndef SMOOTH_SHUTTERS_H
#define SMOOTH_SHUTTERS_H

#include "src/types.h"

// One frame of the moving shutters. False leaves it to the game.
bool GameHook_OperateShutters(void);
// The shutters of a room Link has just come into. False leaves them to the game.
bool GameHook_CloseShutters(void);

#endif  // SMOOTH_SHUTTERS_H
