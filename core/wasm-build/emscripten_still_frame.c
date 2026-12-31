/* @layer core-wasm-build @kind native */
// The picture of a paused game, drawn once more when the host asks the core to record or to leave out something else.
// The light, the ground, the water and the weather are laid over what the core notes while it draws, and a paused core
// draws nothing. Without this, an effect that comes back during a pause would stay away until the next frame of the game.
// The game itself does not run for it.

#include <stdint.h>
#include <stdbool.h>

#include "snes/ppu.h"

#include "src/types.h"
#include "src/zelda_rtl.h"
#include "hd_weather.h"
#include "light_scene.h"

#include "emscripten_internal.h"

static uint16 s_drawn_light;
static uint8 s_drawn_weather;

static uint8 ArmedWeather(void) {
  uint8 kinds = HdWeather_Swap(0);
  HdWeather_Swap(kinds);
  return kinds;
}

void StillFrame_NoteDrawn(void) {
  s_drawn_light = g_light_scene_flags;
  s_drawn_weather = ArmedWeather();
}

void StillFrame_DrawIfChanged(void) {
  if (s_drawn_light == g_light_scene_flags && s_drawn_weather == ArmedWeather()) return;
  DrawGameFrame();
}
