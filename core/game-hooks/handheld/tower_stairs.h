/* @layer core-game-hooks @kind native */
// The stairs before the door of Ganon's Tower.
#ifndef HANDHELD_TOWER_STAIRS_H
#define HANDHELD_TOWER_STAIRS_H

#include "src/types.h"

enum { kTileAttr_Stairs = 0x22 };

/** True for a tile of the stairs that the original counts as plain floor. Call site: tile_detect.c. */
bool GameHook_IsStairOfTower(uint16 column, uint16 y);

#endif  // HANDHELD_TOWER_STAIRS_H
