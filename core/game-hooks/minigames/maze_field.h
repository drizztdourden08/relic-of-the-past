/* @layer core-game-hooks @kind native */
// The field of the race as a maze of the seed (maze_field.c): its tiles, its hidden things and the
// places of the people in it.
#ifndef MINIGAMES_MAZE_FIELD_H
#define MINIGAMES_MAZE_FIELD_H

#include "src/types.h"

enum { kMaze_Area = 0x28 };

// True while the seed has a maze and its gate is open.
bool MazeField_On(void);
// The same, with the player standing in the area.
bool MazeField_Here(void);

// Writes the maze over a decoded 64 wide map of |screen|. Called for the live map at the end of every
// load (overworld.c) and for the map the reachability queries decode (state_queries_grids.c).
void GameHook_MazeFieldApply(uint16 *map16, int screen);

// The table that says which four tiles make a 16 px tile. The maze needs two that no area of the game
// has, so with a maze the table is a copy with those two at the end.
const uint16 *GameHook_Map16Table(const uint16 *vendored, uint32 bytes);

// How many 16 px tiles that table holds: |bytes| of the vendored one, and the two of the maze. Whoever checks a
// tile number asks this and not the size of the asset.
int GameHook_Map16Count(uint32 bytes);

// The place of a sprite in the area's own list, in 16 px tiles: the man and the item have new ones.
void GameHook_MazeSpritePlace(uint8 type, uint8 *x, uint8 *y);

// What hides at |pos| of the area: a kind of the game's own list, 0 for nothing, -1 to ask the game.
int GameHook_MazeSecret(uint16 pos);

#endif  // MINIGAMES_MAZE_FIELD_H
