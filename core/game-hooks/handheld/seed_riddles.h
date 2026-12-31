/* @layer core-game-hooks @kind native */
// What the ten riddles give in a seed (seed_riddles.c).
#ifndef HANDHELD_SEED_RIDDLES_H
#define HANDHELD_SEED_RIDDLES_H

#include "src/types.h"

// Hands over the item the seed put behind riddle |riddle| (1 to 10), as the held up receipt of any gift.
// Call it once, after the riddle was counted as solved in the save. False when there is none: the talk
// goes on as in the original.
bool SeedRiddles_Give(int riddle);

// True while a seed runs its tables, so the original gifts do not count.
bool SeedRiddles_InPlay(void);

// Whether the last riddle teaches the sword technique. Always true outside a seed. In a seed it is false
// when the technique lies somewhere else as an item, or when the seed leaves it out.
bool SeedRiddles_LastTeaches(void);

#endif  // HANDHELD_SEED_RIDDLES_H
