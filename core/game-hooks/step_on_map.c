/* @layer core-game-hooks @kind native */
// The game keeps 512 pixels of the outdoors ready, counted from where the camera stood, and adds a column on the side
// it scrolls to. A view as wide as that shows a few columns that still belong to the other end. In play the wide view
// is drawn from the whole map instead. Some scenes have a step of their own and were left out: after a cave the old
// columns stood at the edge until Link could walk.
#include "game_hooks_internal.h"

enum {
  kStep_BigDoorBehindLink = 9,
  kStep_WalkOutDown = 10,
  kStep_WalkOutUp = 11,
  kStep_BigDoor = 12,
  kStep_OutOfTheWater = 42,
  kStep_Weathervane = 45,
};

bool GameHook_StepStaysOnMap(void) {
  if (main_module_index != MODULE_OVERWORLD || !(enhanced_features0 & kFeatures0_WidescreenVisualFixes)) return false;
  return (submodule_index >= kStep_BigDoorBehindLink && submodule_index <= kStep_BigDoor) || submodule_index == kStep_OutOfTheWater
      || submodule_index == kStep_Weathervane;
}
