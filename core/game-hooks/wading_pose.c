/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "light_scene.h"

enum {
  kPose_Walk = 0,
  kWalkSteps = 8,
  kTicksPerStep = 5,
  kDirections = 0xf,
};

void GameHook_WadingPose(uint8 *group, uint8 *step) {
  if (!(g_light_scene_flags & kLightScene_Wading)) return;
  const bool moves = submodule_index == 0 && ((joypad1H_last & kDirections) != 0 || (swimcoll_var7[0] | swimcoll_var7[1]));
  *group = kPose_Walk;
  *step = moves ? (uint8)(frame_counter / kTicksPerStep % kWalkSteps + 1) : 0;
}
