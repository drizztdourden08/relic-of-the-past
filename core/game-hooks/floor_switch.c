/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "floor_switch.h"

static bool s_enabled;

EMSCRIPTEN_KEEPALIVE
void WasmSetFloorSwitchFeedback(int enabled) {
  s_enabled = enabled != 0;
}

// The native room latch occupies bit zero. Its upper bits travel with the shutter
// counter in save states and are cleared alongside the latch when a room loads.
enum { kMoving = 0x80,
       kPress = 0x40 };

bool GameHook_StartFloorSwitch(bool pressed) {
  if (!s_enabled || (enhanced_features3 & kFeatures3_VanillaSafe)) return false;
  dung_door_switch_triggered |= kMoving | (pressed ? kPress : 0);
  return true;
}

bool GameHook_FloorSwitchMoving(void) {
  return (dung_door_switch_triggered & kMoving) != 0;
}

void GameHook_AdvanceFloorSwitch(void) {
  if (!GameHook_FloorSwitchMoving()) return;
  if (submodule_index == 0) {
    // Let the original sequence own its graphics, collision and sound. A return
    // to regular play signals completion, including a room with no shutter doors.
    submodule_index = 5;
    OperateShutterDoors();
    if (submodule_index == 5) {
      submodule_index = 0;
      return;
    }
  }
  dung_door_switch_triggered &= ~(kMoving | kPress);
}

int GameHook_FloorSwitchShift(void) {
  if (submodule_index || !(dung_door_switch_triggered & kPress)) return 0;
  return door_animation_step_indicator < 2 ? 1 : door_animation_step_indicator < 4 ? -1
                                                                                   : 0;
}
