/* @layer core-game-hooks @kind native */
// The two ways the core numbers the items in hud_cur_item, and the step from one to the other.
#ifndef GAME_HOOKS_ITEM_NUMBERS_H
#define GAME_HOOKS_ITEM_NUMBERS_H

#include "src/types.h"

// True while every bottle and the shovel have a number of their own: the L/R item switch or the host
// menu is on. False is the game's own numbering, with one number for the bottles and none for the shovel.
bool ItemNumbers_Split(void);

// Called by SyncGateWords (zelda_rtl.c) once every gate word is in WRAM, with ItemNumbers_Split() as it
// was before. When the numbering changed, the chosen item gets its number in the new one.
void ItemNumbers_Follow(bool was_split);

#endif  // GAME_HOOKS_ITEM_NUMBERS_H
