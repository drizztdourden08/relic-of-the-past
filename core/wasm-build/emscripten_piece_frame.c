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

// The size of the view, or of the console's own picture in a core without a window.
EMSCRIPTEN_KEEPALIVE
int WasmGetPieceFrameWidth(void) {
  return g_snes_width ? g_snes_width : 256;
}

EMSCRIPTEN_KEEPALIVE
int WasmGetPieceFrameHeight(void) {
  return g_snes_height ? g_snes_height : 224;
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
