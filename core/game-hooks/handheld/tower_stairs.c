/* @layer core-game-hooks @kind native */
/**
 * The stairs to Ganon's Tower go on under the balcony. The last three rows of steps are plain floor in the
 * original, so Link, slow on the steps above, takes them in one bound. The handheld gives these six tiles
 * the kind of the others.
 */
#include "tower_stairs.h"
#include "handheld.h"

#include "src/variables.h"

enum { kFirstColumn = 287,
       kLastColumn = 288,
       kTop = 104,
       kBottom = 127,
       kDarkWorld = 0x40,
       kSpecialAreas = 0x80 };

bool GameHook_IsStairOfTower(uint16 column, uint16 y) {
  if (column < kFirstColumn || column > kLastColumn || y < kTop || y > kBottom)
    return false;
  bool is_dark_world = (overworld_screen_index & (kDarkWorld | kSpecialAreas)) == kDarkWorld;
  return is_dark_world && Handheld(kHandheld_TowerStairsWalk) != 0;
}
