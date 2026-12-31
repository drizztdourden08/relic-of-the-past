/* @layer core-game-hooks @kind native */
// A land mine stays quiet under a dash. By description: the routine of the handheld (0x080f037c)
// reads like the original one.
#include "handheld.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

bool GameHook_DashPassesMine(void) {
  return Handheld(kHandheld_MinesNeedTouch) != 0 && link_is_running;
}
