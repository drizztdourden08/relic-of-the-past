/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SEAM_MOAT_H
#define GAME_HOOKS_SEAM_MOAT_H

#include "src/types.h"

enum { kSeamMoat_Rows = 20 };

// The word at a cell of the Pyramid's area so that its moat is whole, or 0 where the area stays as it is.
uint16 SeamMoat_Word(const uint16 *map, int across, int x, int y);

#endif  // GAME_HOOKS_SEAM_MOAT_H
