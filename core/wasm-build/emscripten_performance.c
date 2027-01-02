/* @layer core-wasm-build @kind native */
// The time each drawn tick took, handed to the app while a profile records it. Off by default, and then no clock is read.

#include <stdbool.h>
#include <SDL.h>
#include <emscripten.h>

#include "src/types.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

#include "emscripten_internal.h"

static bool s_logging;
static double s_start, s_steps_start, s_draw_start, s_last_shown;

static double Now(void) { return s_logging ? emscripten_get_now() : 0; }

EMSCRIPTEN_KEEPALIVE void WasmSetPerformanceLogging(int enabled) {
  s_logging = enabled != 0;
  s_last_shown = 0;
}

void PerformanceLog_TickStarted(void) {
  s_start = Now();
  if (g_paused) s_last_shown = 0;
}

void PerformanceLog_StepsStarted(void) { s_steps_start = Now(); }

void PerformanceLog_DrawStarted(void) { s_draw_start = Now(); }

void PerformanceLog_TickEnded(int steps) {
  if (!s_logging || g_paused || !SdlRenderer_IsReady()) return;
  double end = Now();
  int state = main_module_index | (submodule_index << 8) | (!!player_is_indoors << 16) | (!!savegame_is_darkworld << 17);
  EM_ASM({
    if (Module.onPerformanceFrame)
      Module.onPerformanceFrame($0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);
  }, end, s_last_shown ? end - s_last_shown : 0, s_draw_start - s_steps_start,
     end - s_draw_start, end - s_start, g_frames_run, steps, state, dungeon_room_index,
     overworld_area_index, link_x_coord, link_y_coord);
  s_last_shown = end;
}
