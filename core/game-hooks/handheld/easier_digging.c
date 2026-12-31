/* @layer core-game-hooks @kind native */
// The shovel is quicker, so the half minute of the Digging Game holds more digs.
//
// The rules of the game are the same on both (0x080a262c: 25 digs, then one in four of one in eight).
// The steps of a dig last 7, 12 and 10 frames (0x081690d6), 7, 18 and 16 in the original.
#include "handheld.h"
#include "world.h"

static const uint8 kSteps[] = {7, 12, 10, 7, 12, 10};

uint8 GameHook_ShovelStep(int step, uint8 vendored) {
  bool quick = Handheld(kHandheld_EasierDigging) != 0 && step >= 0 && step < countof(kSteps);
  return quick ? kSteps[step] : vendored;
}
