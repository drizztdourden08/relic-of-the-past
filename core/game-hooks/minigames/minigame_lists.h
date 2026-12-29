/* @layer core-game-hooks @kind native */
// The result lists of the minigames (minigame_lists.c): what each opened chest, each dig and
// each won game of the grove holds.
#ifndef MINIGAMES_MINIGAME_LISTS_H
#define MINIGAMES_MINIGAME_LISTS_H

#include "src/types.h"

// The games, in the order of MINIGAME_IDS in packages/randomizer/src/world/minigames.
enum {
  kMinigame_Chest = 0,
  kMinigame_Kakariko = 1,
  kMinigame_LostWoods = 2,
  kMinigame_Digging = 3,
  kMinigame_Archery = 4,
  kMinigame_GroveBall = 5,
  kMinigame_GrovePots = 6,
  kMinigames = 7,
};

// One result: a receive id of the game below kResult_Ids, an item of the seed as kResult_Item plus its
// number, or one of the two that give nothing.
enum {
  kResult_Ids = 76,
  kResult_Item = 0x80,
  kResult_Bee = 0xfe,
  kResult_Nothing = 0xff,
  kMinigame_MaxItems = 10,
};

// The two games in the clearing of the flute boy (grove/), whose save bytes are their own.
static inline bool Minigame_InGrove(int game) { return game >= kMinigame_GroveBall; }

static inline bool Result_IsItem(int result) {
  return result >= kResult_Item && result < kResult_Item + kMinigame_MaxItems;
}

// True while the seed has a list for |game| and the shared gate is open.
bool MinigameList_On(int game);

// The next result of |game|, counted in the save. An item an earlier result showed and nobody took
// comes first and is not counted again; |lying| has one bit per item that lies in the world now.
int MinigameList_Next(int game, uint16 lying);

// The items of the seed. |number| is the item's place among the game's own items.
bool MinigameItem_Given(int game, int number);
// The receive id the item has as a picture, -1 when none is armed.
int MinigameItem_Picture(int game, int number);
// Marks the item given, arms its line, tells the host and answers the receive id to hand over.
uint8 MinigameItem_Give(int game, int number);
// Link takes result |result| of |game| in his hands. False for a result that is nothing to hold.
bool MinigameList_HandOver(int game, int result);

#endif  // MINIGAMES_MINIGAME_LISTS_H
