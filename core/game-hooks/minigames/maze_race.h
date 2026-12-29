/* @layer core-game-hooks @kind native */
// The rules of the race through the maze of a seed (maze_race.c).
#ifndef MINIGAMES_MAZE_RACE_H
#define MINIGAMES_MAZE_RACE_H

#include "src/types.h"

// The clock steps (63 frames each) a won run has to stay below.
int GameHook_MazeLimit(int vendored);

// Called while the clock runs: the woman at the start |k| lets the player begin again. True when she did.
bool GameHook_MazeStartsAgain(int k);

// True while the item waits for a won run.
bool GameHook_MazeItemWaits(void);

// Called once a sideways jump has picked its landing place. The path below the maze is less deep than
// such a jump expects, so the player is kept on it and not put into the dark cliff.
void GameHook_SideJumpLanded(void);

#endif  // MINIGAMES_MAZE_RACE_H
