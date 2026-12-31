/* @layer core-game-hooks @kind native */
// A fall the game does not know ends in the player's house, no longer in the hidden room. By
// description: where such a fall ends on the handheld is not known.
#include "handheld.h"
#include "world.h"

enum { kEntrance_Home = 1 };

uint8 GameHook_UnknownFall(uint8 vendored) {
  return Handheld(kHandheld_ClosedHiddenRoom) != 0 ? kEntrance_Home : vendored;
}
