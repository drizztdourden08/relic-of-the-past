/* @layer core-game-hooks @kind native */
// No dust falls from a wall that a bomb opened.
#include "looks.h"
#include "handheld.h"

bool GameHook_WallDustStaysAway(void) {
  return Handheld(kHandheld_NoBombDust) != 0;
}
