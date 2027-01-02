/* @layer core-game-hooks @kind native */
// The picture that lies under the true one. The host lays the sleeping places into it, one picture of the frame's
// own size, and the drawing takes from it wherever the loaded place has no ground. The HUD, the player and every
// other figure stand above it, and whoever reads the frame later sees one picture.
#include "../game_hooks_internal.h"
#include <stdlib.h>
#include "fluid_state.h"

static uint32 *s_under;
static int s_width, s_height;
static bool s_filled, s_lent;

// The buffer for a picture of |width| x |height| pixels (BGRA), black until the host fills it.
EMSCRIPTEN_KEEPALIVE
int WasmFluidUnder(int width, int height) {
  if (width != s_width || height != s_height || s_under == NULL) {
    free(s_under);
    s_under = calloc((size_t)width * height, sizeof(uint32));
    s_width = s_under ? width : 0, s_height = s_under ? height : 0;
  }
  return (int)(uintptr_t)s_under;
}

// Whether the next picture has anything to lie on.
EMSCRIPTEN_KEEPALIVE
void WasmFluidUnderReady(int filled) { s_filled = filled != 0; }

// For a sleeping copy whose place gives way as a cover: what lay under the picture when the player left it, moved by
// the host as the view moves. |pixels| has the size of the buffer it takes the place of.
EMSCRIPTEN_KEEPALIVE
void WasmFluidSleepUnder(uint32 *pixels) { s_under = pixels, s_lent = true; }

// The sleeping places are drawn in full light. Under a screen that fades they fade with it.
const uint32 *GameHook_FluidUnderRow(const Ppu *ppu, const uint32 *row) {
  enum { kFull = 15,
         kRedAndBlue = 0xff00ff,
         kGreen = 0xff00 };
  static uint32 s_line[kPpuXPixels];
  if (ppu->brightness >= kFull) return row;
  const uint32 share = ppu->brightness * 256 / kFull;
  const int from = kPpuExtraLeftRight - ppu->extraLeftRight, end = from + 256 + 2 * ppu->extraLeftRight;
  for (int i = from; i < end; i++)
    s_line[i] = (((row[i] & kRedAndBlue) * share >> 8) & kRedAndBlue) | (((row[i] & kGreen) * share >> 8) & kGreen);
  return s_line;
}

void GameHook_FluidUnder(void) {
  Ppu *ppu = g_zenv.ppu;
  bool used = s_filled && s_under != NULL && Fluid_On(kFluid_All) && (s_lent || !Fluid_IsSleeping())
           && s_width == 256 + 2 * ppu->extraLeftRight;
  ppu->underPixels = used ? s_under : NULL;
  ppu->underWidth = s_width, ppu->underHeight = s_height;
  ppu->farView = Fluid_MovesView();
  ppu->shiftsUpperLayer = false;
  if (used) ppu->renderFlags |= kPpuRenderFlags_BlackBackdrop;
}
