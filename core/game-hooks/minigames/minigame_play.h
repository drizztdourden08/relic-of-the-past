/* @layer core-game-hooks @kind native */
// The seams of the chest games (chest_games.c), the digging game (digging_list.c) and archery
// (archery_goals.c). Each one hands the vendored value back while the seed says nothing about the game.
#ifndef MINIGAMES_MINIGAME_PLAY_H
#define MINIGAMES_MINIGAME_PLAY_H

#include "src/types.h"

// The chests of one round.
uint8 GameHook_MinigameChests(int game, uint8 vendored);
// What the chest just opened holds: a receive id, 0xff for nothing, -1 to let the game roll.
int GameHook_MinigameChest(void);

// The seconds of one digging game.
uint8 GameHook_DigSeconds(uint8 vendored);
// A dig inside the field, answered from the list. False to let the game roll.
bool GameHook_DigByList(void);
// The item a dig laid on the ground as sprite |k|: whether it is one, its picture, its hand-over.
bool GameHook_IsDugItem(int k);
bool GameHook_DrawDugItem(int k);
bool GameHook_TakeDugItem(int k);

#endif  // MINIGAMES_MINIGAME_PLAY_H
