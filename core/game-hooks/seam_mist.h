/* @layer core-game-hooks @kind native */
// Around Death Mountain the abyss and the clouds end in a straight line where another area begins. With the land without
// borders a bank of clouds lies there, in the shape and the colors of the clouds the mountain has.
//
// The bank is part of the ground in the picture and lies below every figure, so light and weather treat it like the
// clouds of the game. It lies only where nobody can walk. The core in play draws it for the areas beside its own too.
#ifndef GAME_HOOKS_SEAM_MIST_H
#define GAME_HOOKS_SEAM_MIST_H

#include "src/types.h"

struct Ppu;

// Before the lines of a frame: finds the puffs in view.
void SeamMist_Begin(struct Ppu *ppu);
// After the background and the figures of a line are drawn, before anybody reads them.
void GameHook_SeamMistLine(struct Ppu *ppu, int y);

#endif  // GAME_HOOKS_SEAM_MIST_H
