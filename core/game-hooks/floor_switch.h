/* @layer core-game-hooks @kind native */
#ifndef FLOOR_SWITCH_H
#define FLOOR_SWITCH_H

#include "src/types.h"

bool GameHook_StartFloorSwitch(bool pressed);
bool GameHook_FloorSwitchMoving(void);
void GameHook_AdvanceFloorSwitch(void);
int GameHook_FloorSwitchShift(void);

#endif
