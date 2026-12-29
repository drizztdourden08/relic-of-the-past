/* @layer core-game-hooks @kind native */
// The switch byte of the first Japanese version's behaviour (original_quirks.h): what the host asked
// for, what this frame holds, and the two exports the settings use. What each switch changes stands at
// its one call site in the vendored code.
#include "game_hooks_internal.h"
#include "original_quirks.h"

static uint8 g_wanted_original_quirks;

bool GameHook_OriginalQuirk(uint8 quirk) {
  return (g_ram[kRam_OriginalQuirks] & quirk) != 0;
}

uint8 OriginalQuirks_WantedByte(void) {
  return (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) ? 0 : g_wanted_original_quirks;
}

int GameHook_PadDirections(int inputs) {
  enum { kUpDown = 0x30, kLeftRight = 0xc0 };
  if (OriginalQuirks_WantedByte() & kOriginalQuirk_OppositeDirections)
    return inputs;
  if ((inputs & kUpDown) == kUpDown)
    inputs &= ~kUpDown;
  if ((inputs & kLeftRight) == kLeftRight)
    inputs &= ~kLeftRight;
  return inputs;
}

// |quirks| is a set of kOriginalQuirk_* bits, 0 for the vendored game. It takes effect with the next frame.
EMSCRIPTEN_KEEPALIVE
void WasmSetOriginalQuirks(int quirks) {
  g_wanted_original_quirks = (uint8)(quirks & kOriginalQuirk_All);
}

// The switches the last frame ran under, so 0 under Vanilla Safe whatever was asked for.
EMSCRIPTEN_KEEPALIVE
int WasmGetOriginalQuirks(void) {
  return g_ram[kRam_OriginalQuirks];
}
