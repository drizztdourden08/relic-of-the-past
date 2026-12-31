/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SEAM_CORNER_H
#define GAME_HOOKS_SEAM_CORNER_H

#include "src/types.h"

bool SeamCorner_Has(int area);
// The word at a cell of |area| so that the high ground of Death Mountain has a rim and a corner where it ends at the
// next area, or 0 where the cell stays as it is. |was| is the word the game has there.
uint16 SeamCorner_Word(int area, uint16 was, int x, int y);

#endif  // GAME_HOOKS_SEAM_CORNER_H
