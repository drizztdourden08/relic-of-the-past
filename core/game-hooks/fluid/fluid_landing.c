/* @layer core-game-hooks @kind native */
// Flights the game itself shows: to and from the mountain. Once the land around the landing place is loaded, the
// screen stays dark until every layer of the host has it ready, for kMostDark frames at most.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kButton_Cancel = 0x40, kState_LoadLand = 7, kState_FadeIn = 9, kMostDark = 90 };

static bool s_is_told, s_is_ready;
static int s_waited;

static bool IsHeld(void) { return s_is_told && overworld_map_state == kState_FadeIn && INIDISP_copy == 0; }

// The area whose layers the dark waits for, -1 for none.
EMSCRIPTEN_KEEPALIVE
int WasmFluidLandingWaits(void) { return IsHeld() && !s_is_ready ? overworld_area_index : -1; }

EMSCRIPTEN_KEEPALIVE
void WasmFluidLandingDrawn(void) { s_is_ready = true; }

// Runs in each frame of the map's screen that the game's own flight takes. True while the dark goes on.
bool FluidLanding_Waits(void) {
  if (overworld_map_state == kState_LoadLand) {
    s_is_told = Fluid_On(kFluid_Bird) && !Fluid_IsSleeping() && !(some_menu_ctr & kButton_Cancel);
    s_is_ready = false, s_waited = 0;
  }
  if (IsHeld() && !s_is_ready && s_waited++ < kMostDark) return true;
  if (overworld_map_state == kState_FadeIn) s_is_told = false;
  return false;
}
