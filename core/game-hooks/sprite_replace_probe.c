/* @layer core-game-hooks @kind native */
// Headless probe for the sprite packs (sprite_replace.c). Gated on the REQUESTED developer-tools bit
// like pond_probes.c, because the gate word only lands in WRAM inside the first frame a harness runs.
#include "game_hooks_internal.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"
#include "snes/ppu.h"

// What the last drawn frame replaced, for a test that follows a pack: 0 the PPU's switch, 1 the slots
// redrawn, 2 the banks in use, 3 the targets left as the game draws them for want of a bank, 4 whether a
// table is loaded, 5 whether the gate is open in WRAM, 6 the item tiles on the HUD layer. -1 without
// Developer Tools.
EMSCRIPTEN_KEEPALIVE
int WasmProbeSpriteReplace(int what) {
  if (!(g_wanted_gate_words[0] & kFeatures0_DeveloperTools)) return -1;
  switch (what) {
    case 0: return g_zenv.ppu->replaceActive;
    case 1: return SpriteReplace_LastDrawn().slots;
    case 2: return SpriteReplace_LastDrawn().banks;
    case 3: return SpriteReplace_LastDrawn().dropped;
    case 4: return ReplaceTable_Loaded();
    case 5: return (enhanced_features4 & kSpriteReplace_Gate) != 0;
    case 6: return g_zenv.ppu->replaceIconCount;
  }
  return -1;
}
