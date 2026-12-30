/* @layer core-game-hooks @kind native */
// The places outside that a bush, a rock, a grave or a tree covers (map_places.c).
#ifndef MAP_PLACES_H
#define MAP_PLACES_H

#include "src/types.h"

// The number of a place is the entrance behind it. A warp tile has none: it is kWarpPlace plus its area.
enum { kWarpPlace = 0x100 };

// Whether the player sees the place open at this moment. A plain read.
bool MapPlace_IsOpenNow(uint16 place);

#endif  // MAP_PLACES_H
