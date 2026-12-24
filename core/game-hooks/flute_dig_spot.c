/* @layer core-game-hooks @kind native */
// The buried instrument's tile, moved by a seed (kFluteDigSpot_Gate).
//
// The overworld tile interaction compares the dug tile with one constant position, and the dug-up
// item is then created at one constant coordinate. The hook below answers the first. The second is
// moved from the item's own draw seam (receipt_ancilla_draws.c), which the item reaches in the same
// frame it is created and before anything of it was drawn, so the vendored code needs one call-site.
//
// The position is the game's own: row times 128 plus column times 2 over the area's 32 by 32 tiles.
// The shovel handler tests the low byte of it alone, so a position whose low byte is zero could
// never give the item and is refused here.
//
// The tile is session state the host arms again from the seed, so no save byte and no save state
// carries it. With the bit clear or nothing armed, both seams keep the vendored values.
#include "game_hooks_internal.h"
#include "src/ancilla.h"
#include "flute_dig_spot.h"

enum {
  kVendoredPos = 0x492,
  kVendoredX = 0x490,
  kVendoredY = 0xa8a,
  kPosEnd = 32 * 128,
  kPosColumnBits = 0x7e,
  kPosColumnEnd = 32 * 2,
  kSpawnRise = 24,
  kFirstFrameRise = 22,
};

static uint16 g_dig_pos;

static bool SpotIsMoved(void) {
  return (enhanced_features4 & kFluteDigSpot_Gate) != 0 && g_dig_pos != 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetFluteDigSpot(int pos) {
  bool on_a_tile = pos > 0 && pos < kPosEnd && !(pos & 1) && (pos & kPosColumnBits) < kPosColumnEnd;
  g_dig_pos = on_a_tile && (pos & 0xff) ? (uint16)pos : 0;
  return g_dig_pos != 0;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearFluteDigSpot(void) {
  g_dig_pos = 0;
}

// overworld.c Overworld_ToolAndTileInteraction: the position that hides the item (vanilla: the
// argument).
uint16 GameHook_FluteDigSpot(uint16 vendored_pos) {
  return SpotIsMoved() ? g_dig_pos : vendored_pos;
}

static int ColumnOf(int pos) {
  return (pos & kPosColumnBits) >> 1;
}

static int RowOf(int pos) {
  return pos >> 7;
}

bool FluteDigSpot_MoveSpawn(int k, int *dx, int *dy) {
  if (!SpotIsMoved() || ancilla_step[k] != 0)
    return false;
  if (ancilla_z_vel[k] != kSpawnRise && ancilla_z_vel[k] != kFirstFrameRise)
    return false;
  int x = Ancilla_GetX(k), y = Ancilla_GetY(k);
  if (y != kVendoredY || x < kVendoredX - 1 || x > kVendoredX + 1)
    return false;
  *dx = (ColumnOf(g_dig_pos) - ColumnOf(kVendoredPos)) * 16;
  *dy = (RowOf(g_dig_pos) - RowOf(kVendoredPos)) * 16;
  Ancilla_SetXY(k, x + *dx, y + *dy);
  return true;
}
