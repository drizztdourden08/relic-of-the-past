/* @layer core-game-hooks @kind native */
// What the player has seen of a seed's items without taking them (seen_items.c).
#ifndef SEEN_ITEMS_H
#define SEEN_ITEMS_H

#include "src/types.h"

// Sprite |k| was drawn as the seed's item |grant|, whose table entry reports as |fire_id| (-1 for none).
void SeenItems_Note(int k, int grant, int fire_id);

#endif  // SEEN_ITEMS_H
