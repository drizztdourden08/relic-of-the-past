/* @layer core-game-hooks @kind native */
// Whether the player is drawn, and how. A sleeping copy never shows him: he stands in the true one. In the air
// the bird's own drawing takes his place. On the stairs he is drawn from what a hidden change left behind.
#include "../game_hooks_internal.h"
#include "src/player_oam.h"
#include "fluid_state.h"

enum { kPoseStart = 0x20 };  // where he stands, how he turns, what his arms and legs do

static bool s_hidden, s_posing;

void Fluid_HidePlayer(bool hidden) { s_hidden = hidden; }

bool GameHook_FluidHidesPlayer(void) { return !s_posing && (s_hidden || Fluid_IsSleeping()); }

void Fluid_KeepPose(FluidPose *pose) {
  memcpy(pose->bytes, &g_ram[kPoseStart], kFluid_PoseBytes);
  pose->floor = link_is_on_lower_level;
}

static void TakePose(const FluidPose *pose) {
  memcpy(&g_ram[kPoseStart], pose->bytes, kFluid_PoseBytes);
  link_is_on_lower_level = pose->floor;
}

void Fluid_DrawPose(const FluidPose *pose) {
  FluidPose own;
  Fluid_KeepPose(&own);
  TakePose(pose);
  s_posing = true;
  LinkOam_Main();
  s_posing = false;
  TakePose(&own);
}
