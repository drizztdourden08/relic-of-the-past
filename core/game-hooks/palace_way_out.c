/* @layer core-game-hooks @kind native */
// The room still runs to its end on the frame the way out begins. A door that shuts on that frame, because
// the block of the cane on its button goes away, sets the step of the room. The module of the way out has no
// such step: the cartridge jumps to a wrong address there and this port waits for ever. The step goes back to
// the first one, and nothing else of the frame changes.
#include "palace_way_out.h"
#include "src/types.h"
#include "src/variables.h"
#include "src/features.h"

void GameHook_KeepWayOutStep(void) {
  if (enhanced_features2 & kFeatures2_SkipDungeonUpdateAfterModuleExit)
    submodule_index = 0;
}
