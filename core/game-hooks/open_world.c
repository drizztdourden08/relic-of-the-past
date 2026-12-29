/* @layer core-game-hooks @kind native */
// The switch byte of the open world (open_world.h): what the host asked for, what this frame holds, and
// the two exports the round uses.
#include "game_hooks_internal.h"

static uint8 g_wanted_open_world;

bool OpenWorld_On(uint8 bit) {
  return (g_ram[kRam_OpenWorld] & bit) != 0;
}

uint8 OpenWorld_WantedByte(void) {
  return (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) ? 0 : g_wanted_open_world;
}

// |switches| is a set of kOpenWorld_* bits, 0 for the plain game. It takes effect with the next frame.
// Doors, floors and blocks are read as a room loads, so the room on screen keeps its own.
EMSCRIPTEN_KEEPALIVE
void WasmSetOpenWorld(int switches) {
  g_wanted_open_world = (uint8)(switches & kOpenWorld_All);
}

// The switches the last frame ran under, so 0 under Vanilla Safe whatever was asked for.
EMSCRIPTEN_KEEPALIVE
int WasmGetOpenWorld(void) {
  return g_ram[kRam_OpenWorld];
}
