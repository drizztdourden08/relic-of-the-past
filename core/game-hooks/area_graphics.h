/* @layer core-game-hooks @kind native */
#ifndef AREA_GRAPHICS_H
#define AREA_GRAPHICS_H

#include "src/types.h"

bool GameHook_RainMayRun(void);
void GameHook_AreaSpriteTables(void);
bool GameHook_AreaNeedsFade(void);
void GameHook_AreaFadeLoad(void);
void GameHook_AreaScrollLoad(void);

#endif
