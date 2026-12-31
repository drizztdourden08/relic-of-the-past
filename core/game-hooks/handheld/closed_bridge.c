/* @layer core-game-hooks @kind native */
// A bomb of the player lies dry.
//
// The clouds beside the bridge of Death Mountain have the tile of shallow water, so a bomb that is
// thrown there gets rings and a splash. The handheld's routine that draws a bomb (0x0811b278) asks
// for no tile any more: neither clouds nor water give it rings.
#include "handheld.h"
#include "world.h"

bool GameHook_BombLiesDry(void) {
  return Handheld(kHandheld_ClosedBridge) != 0;
}
