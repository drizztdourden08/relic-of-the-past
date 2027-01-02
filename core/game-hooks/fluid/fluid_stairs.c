/* @layer core-game-hooks @kind native */
// A staircase connects two distinct floors. Load the native destination between
// pictures, then align its real landing with the step the player just took.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kFatStairs = 6,
       kSpiral = 14,
       kStraightUp = 18,
       kStraightDown = 19,
       kStairsCap = 600 };

bool Fluid_StairsBegin(void) {
  if (!Fluid_On(kFluid_Stairs) || main_module_index != MODULE_DUNGEON || subsubmodule_index != 0) return false;
  return submodule_index == kFatStairs || submodule_index == kSpiral || submodule_index == kStraightUp || submodule_index == kStraightDown;
}

bool Fluid_RunStairs(int *shift_x, int *shift_y) {
  const int stairs = submodule_index;
  const int x = link_x_coord, y = link_y_coord;
  for (int i = 0; i < kStairsCap && main_module_index == MODULE_DUNGEON && submodule_index == stairs; i++)
    ZeldaRunFrame(0);
  if (main_module_index != MODULE_DUNGEON || submodule_index == stairs) return false;
  *shift_x = link_x_coord - x, *shift_y = link_y_coord - y;
  return true;
}

// Older renderers query these exports before drawing a copy of the floor.
EMSCRIPTEN_KEEPALIVE
int WasmFluidClimb(void) { return 0; }

EMSCRIPTEN_KEEPALIVE
int WasmFluidClimbSize(void) { return 0; }
