/* @layer core-wasm-build @kind native */
// The current picture as the game itself draws it, while the host draws light, water and weather over the
// other one. Those effects have the core leave things out of the drawn picture (light_scene.h, hd_weather.h):
// the oval shadows, the painted shade, the rain, the mist and the forest cover. For this one draw they are
// back, and the record the host reads stays the one of the drawn picture. Nothing runs until the host asks.

#include <stdint.h>
#include <stdlib.h>
#include <emscripten.h>

#include "snes/ppu.h"

#include "src/types.h"
#include "src/zelda_rtl.h"
#include "enemies/enemy_burn.h"
#include "hd_weather.h"
#include "light_scene.h"

#include "emscripten_internal.h"

enum { kBytesPerPixel = 4 };

static uint8 *g_original_frame_buf = NULL;
static size_t g_original_frame_size = 0;

static bool EnsureOriginalFrameBuffer(size_t size) {
  if (size == g_original_frame_size) return true;
  free(g_original_frame_buf);
  g_original_frame_buf = (uint8 *)calloc(size, 1);
  g_original_frame_size = g_original_frame_buf ? size : 0;
  return g_original_frame_buf != NULL;
}

// The effects are as before when this returns.
void DrawOriginalPicture(uint8 *pixels, size_t pitch, uint32 more_flags) {
  uint16 light = g_light_scene_flags;
  uint8 weather = HdWeather_Swap(0);
  bool burns = EnemyBurn_Swap(false);
  g_light_scene_flags = 0;
  ZeldaDrawPpuFrame(pixels, pitch, g_ppu_render_flags | more_flags);
  g_light_scene_flags = light;
  HdWeather_Swap(weather);
  EnemyBurn_Swap(burns);
}

// Buffer pointer in the layout of the drawn picture with tight rows. |clean| leaves out the HUD and the sprites, for the
// blurred frame around a wide picture (emscripten_clean_frame.c). Both share the buffer, so read one before asking for the other.
EMSCRIPTEN_KEEPALIVE
int WasmRenderOriginalFrame(int clean) {
  int render_scale = PpuGetCurrentRenderScale(g_zenv.ppu, g_ppu_render_flags);
  size_t pitch = (size_t)(g_snes_width * render_scale) * kBytesPerPixel;
  if (!EnsureOriginalFrameBuffer(pitch * (size_t)(g_snes_height * render_scale))) return 0;

  DrawOriginalPicture(g_original_frame_buf, pitch, clean ? kPpuRenderFlags_NoBG3 | kPpuRenderFlags_NoSprites : 0);
  return (int)(uintptr_t)g_original_frame_buf;
}

// Gives the picture's memory back, once the host shows no original beside the improved one.
EMSCRIPTEN_KEEPALIVE
void WasmFreeOriginalFrame(void) {
  free(g_original_frame_buf);
  g_original_frame_buf = NULL;
  g_original_frame_size = 0;
}
