/* @layer core-game-hooks @kind native */
// What the host asked for, one byte an option, and the way of these bytes into recorded WRAM.
#include "handheld.h"

#include "game_hooks_internal.h"
#include "item_numbers.h"

_Static_assert(kHandheld_Count <= kRam_HandheldEnd - kRam_Handheld, "the options have outgrown their WRAM");

static uint8 g_wanted[kHandheld_Count];

uint8 Handheld(int slot) {
  return g_ram[kRam_Handheld + slot];
}

void Handheld_Sync(void) {
  bool is_vanilla = (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) != 0;
  bool were_items_split = ItemNumbers_Split();
  for (int slot = 0; slot < kHandheld_Count; slot++)
    ZeldaWriteCheatByte(kRam_Handheld + slot, is_vanilla ? 0 : g_wanted[slot]);
  ItemNumbers_Follow(were_items_split);
}

// |value| is 0 for the original game. It takes effect with the next frame.
EMSCRIPTEN_KEEPALIVE
void WasmSetHandheldOption(int slot, int value) {
  if ((unsigned)slot < kHandheld_Count)
    g_wanted[slot] = (uint8)value;
}

// The value the last frame ran under, so 0 under Vanilla Safe whatever was asked for.
EMSCRIPTEN_KEEPALIVE
int WasmGetHandheldOption(int slot) {
  return (unsigned)slot < kHandheld_Count ? Handheld(slot) : 0;
}
