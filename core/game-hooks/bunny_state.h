/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_BUNNY_STATE_H
#define GAME_HOOKS_BUNNY_STATE_H

#include "src/types.h"

uint8 GameHook_StateAfterReceipt(uint8 vanilla_state);
void GameHook_TurnDashEnds(void);

#endif  // GAME_HOOKS_BUNNY_STATE_H
