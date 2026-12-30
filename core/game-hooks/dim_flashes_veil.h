/* @layer core-game-hooks @kind native */
// Dim flashes, the fades to white (warps, the seal of the tower, medallions): the picture fades to a grey of
// about its own brightness instead. It covers what the white covered, without the light (dim_flashes.h).
#ifndef GAME_HOOKS_DIM_FLASHES_VEIL_H
#define GAME_HOOKS_DIM_FLASHES_VEIL_H

#include "src/types.h"

enum { kDimColors = 256 };

// Forgets the last scene: a fade counts only after the picture has shown the game's resting colours.
void DimVeil_Reset(void);

// Fills |out| with the colours to aim for, from the colours the game wants to show. True during a fade.
bool DimVeil_Of(const uint16 *wanted, uint16 *out);

#endif  // GAME_HOOKS_DIM_FLASHES_VEIL_H
