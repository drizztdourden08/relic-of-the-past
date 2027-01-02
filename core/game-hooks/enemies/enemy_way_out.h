/* @layer core-game-hooks @kind native */
#ifndef ENEMIES_ENEMY_WAY_OUT_H
#define ENEMIES_ENEMY_WAY_OUT_H

#include "src/types.h"

// Asked after each side sprite |k| found blocked. True ends a search that could never end (enemy_way_out.c).
bool GameHook_NoSideFree(int k);

// Once a frame, after the enemies have moved.
void EnemyWayOut_FrameEnd(void);

#endif
