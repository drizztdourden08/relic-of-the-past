/* @layer core-wasm-build @kind native */
// The picture a hide and seek round shows the seekers a piece of: the game's own pixels at their own
// size, without the third background layer. The HUD, the text boxes and the maps the game writes there
// would tell where the player is. Sprites stay. Nothing runs until the host asks.

#include <stdint.h>
#include <stdlib.h>
#include <emscripten.h>

#include "snes/ppu.h"

#include "src/types.h"
#include "src/zelda_rtl.h"

#include "emscripten_internal.h"

static uint8 *s_piece_frame = NULL;
static size_t s_piece_size = 0;

// The size ZeldaDrawPpuFrame draws, wide and tall views included. It comes from the PPU, because a core
// without a window has no view size of its own.
EMSCRIPTEN_KEEPALIVE
int WasmGetPieceFrameWidth(void) {
  return 256 + g_zenv.ppu->extraLeftRight * 2;
}

EMSCRIPTEN_KEEPALIVE
int WasmGetPieceFrameHeight(void) {
  int top = g_zenv.ppu->extraTopBottom;
  int bottom = top > 0 ? top : ((g_ppu_render_flags & kPpuRenderFlags_Height240) ? 16 : 0);
  return 224 + top + bottom;
}

// Buffer pointer of the picture in tight rows, or 0 without memory.
EMSCRIPTEN_KEEPALIVE
int WasmRenderPieceFrame(void) {
  size_t pitch = (size_t)WasmGetPieceFrameWidth() * 4, size = pitch * (size_t)WasmGetPieceFrameHeight();
  if (size != s_piece_size) {
    free(s_piece_frame);
    s_piece_frame = (uint8 *)calloc(size, 1);
    s_piece_size = s_piece_frame ? size : 0;
  }
  if (!s_piece_frame) return 0;
  uint32 flags = ((uint32)g_ppu_render_flags & ~(uint32)kPpuRenderFlags_4x4Mode7) | kPpuRenderFlags_NewRenderer | kPpuRenderFlags_NoBG3;
  ZeldaDrawPpuFrame(s_piece_frame, pitch, flags);
  return (int)(uintptr_t)s_piece_frame;
}
