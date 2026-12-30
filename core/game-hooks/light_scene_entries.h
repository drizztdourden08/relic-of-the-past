/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_LIGHT_SCENE_ENTRIES_H
#define GAME_HOOKS_LIGHT_SCENE_ENTRIES_H

#include "light_scene_mask.h"
#include "snes/ppu.h"

void LightEntries_Line(const LightMask *mask, const PpuZbufType *line, int row);
void LightEntries_Free(void);

#endif  // GAME_HOOKS_LIGHT_SCENE_ENTRIES_H
