/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SEAM_VEIL_H
#define GAME_HOOKS_SEAM_VEIL_H

#include "src/types.h"

struct Ppu;

// Three areas lie under a veil of their own: the fog and the treetops of the woods, and the rain of the mire. With the
// land without borders it grows thin toward the areas beside them. |pixels| is a finished line of the picture.
void SeamVeil_Line(const struct Ppu *ppu, int y, uint8 *pixels);

#endif  // GAME_HOOKS_SEAM_VEIL_H
