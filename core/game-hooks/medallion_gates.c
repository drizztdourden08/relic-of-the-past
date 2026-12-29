/* @layer core-game-hooks @kind native */
// Which medallion opens Misery Mire and Turtle Rock, from the seed (kSeedTables_Gate).
//
// The vendored game tests one screen at the end of Ether, the other at the end of Quake, and none at
// the end of Bombos. All three now ask this file. With the bit clear or an entry empty the answer is
// the vendored one, from the same screen, event bit and spot.
//
// The scene that opens a dungeon belongs to the place (trigger_special_entrance 3 and 4), not to the
// medallion, so any of the three can start either scene.
//
// The table is session state the host arms again from the seed, so no save byte carries it.
#include "game_hooks_internal.h"
#include "medallion_gates.h"
#include "minigames/seed_tables.h"
#include "src/ancilla.h"

enum {
  kOpenedBit = 0x20,
  kGates = 2,
};

typedef struct MedallionGate {
  uint8 screen;
  uint8 spot;   // Ancilla_CheckForEntranceTrigger
  uint8 scene;  // trigger_special_entrance
  uint8 original;
} MedallionGate;

static const MedallionGate kGate[kGates] = {
  {0x70, 2, 3, kGateAsks_Ether},
  {0x47, 3, 4, kGateAsks_Quake},
};

static uint8 g_asks[kGates];
static bool g_hide_signs;

static bool Armed(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0;
}

uint8 MedallionGates_Asks(int gate) {
  return Armed() ? g_asks[gate] : kGateAsks_Original;
}

bool MedallionGates_SignsHidden(void) {
  return Armed() && g_hide_signs;
}

// Arms both gates. Returns 1 when the entries make sense, else clears the table and returns 0.
EMSCRIPTEN_KEEPALIVE
int WasmSetMedallionGates(int mire, int turtle_rock, int hide_signs) {
  bool ok = mire >= 0 && mire <= kGateAsks_Nothing && turtle_rock >= 0 && turtle_rock <= kGateAsks_Nothing;
  g_asks[0] = ok ? (uint8)mire : 0;
  g_asks[1] = ok ? (uint8)turtle_rock : 0;
  g_hide_signs = ok && hide_signs != 0;
  return ok;
}

void GameHook_MedallionEnds(uint8 medallion) {
  for (int i = 0; i < kGates; i++) {
    const MedallionGate *gate = &kGate[i];
    uint8 asks = MedallionGates_Asks(i);
    if ((asks == kGateAsks_Original ? gate->original : asks) != medallion) continue;
    if (BYTE(overworld_screen_index) == gate->screen && !(save_ow_event_info[gate->screen] & kOpenedBit) &&
        Ancilla_CheckForEntranceTrigger(gate->spot)) {
      trigger_special_entrance = gate->scene;
      subsubmodule_index = 0;
      BYTE(R16) = 0;
    }
  }
}

void MedallionGates_FrameEnd(void) {
  if (main_module_index < MODULE_PRE_DUNGEON || main_module_index == MODULE_ATTRACT) return;
  for (int i = 0; i < kGates; i++)
    if (MedallionGates_Asks(i) == kGateAsks_Nothing) save_ow_event_info[kGate[i].screen] |= kOpenedBit;
}
