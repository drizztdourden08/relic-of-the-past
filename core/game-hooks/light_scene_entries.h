/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_LIGHT_SCENE_ENTRIES_H
#define GAME_HOOKS_LIGHT_SCENE_ENTRIES_H

#include "light_scene_mask.h"

struct Ppu;

void LightEntries_Line(const struct Ppu *ppu, const LightMask *mask, int row);
void LightEntries_Free(void);
// The entries of the last picture, NULL while nobody asks for them.
uint8 *LightEntries_Data(void);

#endif  // GAME_HOOKS_LIGHT_SCENE_ENTRIES_H
