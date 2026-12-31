/* @layer core-wasm-build @kind native */
// The current picture without the HUD the core draws itself, for the stream page that leaves the
// HUD out. Every other layer, sprite, menu and text box stays, and what the host's light, water and
// weather leave out of the drawn picture is in it too. Nothing runs until the host asks.

#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include <emscripten.h>

#include "snes/ppu.h"

#include "src/types.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"
#include "src/hud.h"

#include "emscripten_internal.h"

// The HUD copy in nmi.c writes this many entries at word_7E0219, and 0x207f is its empty tile.
enum { kBareHudTiles = 165, kBareEmptyTile = 0x207f };

// The modules that run with the HUD up. The title, file select and attract screens (below 6 and 20)
// and the credits (above 25) use the same tilemap for their own text.
enum { kBareFirstModule = 6, kBareAttractModule = 20, kBareLastModule = 25 };

static bool PictureHoldsHud(void) {
  int module = main_module_index;
  if (module < kBareFirstModule || module > kBareLastModule || module == kBareAttractModule) return false;
  return g_hud_hide_mask != HUD_HIDE_ALL;
}

static uint8 *g_bare_frame_buf = NULL;
static size_t g_bare_frame_size = 0;

static bool EnsureBareFrameBuffer(size_t size) {
  if (size == g_bare_frame_size) return true;
  free(g_bare_frame_buf);
  g_bare_frame_buf = (uint8 *)calloc(size, 1);
  g_bare_frame_size = g_bare_frame_buf ? size : 0;
  return g_bare_frame_buf != NULL;
}

// Buffer pointer in the layout of the drawn picture with tight rows, or 0 when the drawn picture
// has no HUD in it already. The HUD entries of the tilemap are put back before this returns.
EMSCRIPTEN_KEEPALIVE
int WasmRenderBareFrame(void) {
  if (!PictureHoldsHud()) return 0;
  int render_scale = PpuGetCurrentRenderScale(g_zenv.ppu, g_ppu_render_flags);
  size_t pitch = (size_t)(g_snes_width * render_scale) * 4;
  if (!EnsureBareFrameBuffer(pitch * (size_t)(g_snes_height * render_scale))) return 0;

  uint16 kept[kBareHudTiles];
  uint16 *hud = &g_zenv.vram[word_7E0219];
  memcpy(kept, hud, sizeof(kept));
  for (int i = 0; i < kBareHudTiles; i++) hud[i] = kBareEmptyTile;
  DrawOriginalPicture(g_bare_frame_buf, pitch, 0);
  memcpy(hud, kept, sizeof(kept));
  return (int)(uintptr_t)g_bare_frame_buf;
}
