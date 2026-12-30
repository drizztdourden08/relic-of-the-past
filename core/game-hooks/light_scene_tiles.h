/* @layer core-game-hooks @kind native */
// The ground of the overworld area the game holds in its memory, as 8x8 tiles.
#ifndef GAME_HOOKS_LIGHT_SCENE_TILES_H
#define GAME_HOOKS_LIGHT_SCENE_TILES_H

#include "src/types.h"

enum { kLightTiles_Side = 128 };

// 128 x 128 tilemap words, row by row from the area's own corner. An area of one screen fills the first 64
// of each and leaves what the last large area held in the rest.
void LightTiles_Write(uint16 *tiles);

int WasmLightTilesWithoutShadows(void);

#endif  // GAME_HOOKS_LIGHT_SCENE_TILES_H
