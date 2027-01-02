/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SEAM_CROWNS_H
#define GAME_HOOKS_SEAM_CROWNS_H
#include "src/types.h"

typedef struct SeamLayers {
  uint16 word, ground, middle;
} SeamLayers;

// x is in map8 tiles from the west of the woods. Row 0 is four tiles above the southern border.
bool SeamCrowns_At(int x, int row, uint16 before, SeamLayers *out);
#endif
