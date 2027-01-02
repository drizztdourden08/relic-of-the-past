/* @layer core-game-hooks @kind native */
// What an enemy drops into water lies on top of it.
//
// The handheld's routine for a thing in water (0x080c9704) still moves the drawing place, but the
// call that draws the rings is gone.
#include "handheld.h"
#include "world.h"

bool GameHook_DropsFloat(void) {
  return Handheld(kHandheld_BombsFloat) != 0;
}
