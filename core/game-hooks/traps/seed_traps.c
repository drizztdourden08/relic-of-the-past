/* @layer core-game-hooks @kind native */
// Traps of a seed, under the shared gate of the seed's tables.
//
// A trap is an item like any other: a chest, a shelf, a person or the delivery of an online room holds its
// id. The receipt is the magic refill with an empty payout, the same road another player's item takes
// (foreign_item.c), so the location is done and nothing enters the bag. The trap itself then waits here
// until Link stands free, and starts one at a time: no trap goes off in a text box, a cutscene, a door,
// the water or while an item is held up.
//
// What waits is session state and never saved. Leaving the file or clearing the gate ends every trap.
#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "traps/seed_traps.h"

enum { kNoTrap = -1,
       kCalmFrames = 24,
       kFramesBetween = 90,
       kMostWaiting = 99,
       kHoldUpReceipt = 0x22,
       kAncillas = 10 };

static bool g_set;
static int g_armed = kNoTrap;
static bool g_unpaid;  // a trap's receipt is up: the refill it goes through comes at its end
static uint8 g_waiting[kTrapKinds];
static int g_calm;

bool SeedTraps_Active(void) {
  return g_set && (enhanced_features4 & kSeedTables_Gate) != 0;
}

static void Forget(void) {
  g_armed = kNoTrap;
  g_unpaid = false;
  g_calm = 0;
  memset(g_waiting, 0, sizeof(g_waiting));
  TrapEffects_Stop();
}

EMSCRIPTEN_KEEPALIVE
void WasmSetTraps(int bees, int seconds, int take) {
  g_set = true;
  TrapEffects_Set(bees, seconds, take);
}

EMSCRIPTEN_KEEPALIVE
void WasmClearTraps(void) {
  g_set = false;
  Forget();
}

// The traps that wait for a calm moment, for a test and for the host.
EMSCRIPTEN_KEEPALIVE
int WasmTrapsWaiting(void) {
  int count = 0;
  for (int i = 0; i < kTrapKinds; i++) count += g_waiting[i];
  return count;
}

uint8 SeedTraps_Resolve(uint8 item) {
  if (!GrantSeamOpen()) return kTrapReceipt;
  g_armed = item - kTrapFirstId;
  printf("[Randomizer] Trap %d picked up\n", g_armed);
  return kTrapReceipt;
}

bool SeedTraps_ReceiptPaysNothing(uint8 item) {
  return g_unpaid && item == kTrapReceipt;
}

void SeedTraps_TilesDecoded(uint8 item) {
  if (g_armed == kNoTrap || item != kTrapReceipt) return;
  if (g_waiting[g_armed] < kMostWaiting) g_waiting[g_armed]++;
  g_unpaid = true;
  TrapLook_Bind((uint8)(kTrapFirstId + g_armed));
  g_armed = kNoTrap;
}

static bool InFile(void) {
  return main_module_index >= MODULE_PRE_DUNGEON && main_module_index != MODULE_ATTRACT;
}

static int NextWaiting(void) {
  for (int i = 0; i < kTrapKinds; i++)
    if (g_waiting[i]) return i;
  return kNoTrap;
}

static bool ItemIsHeldUp(void) {
  for (int k = 0; k < kAncillas; k++)
    if (ancilla_type[k] == kHoldUpReceipt) return true;
  return false;
}

static void StartWaiting(void) {
  int kind = NextWaiting();
  if (kind == kNoTrap || ItemIsHeldUp() || !TrapEffects_CanStart()) {
    if (g_calm > 0) g_calm = 0;
    return;
  }
  if (++g_calm < kCalmFrames) return;
  g_calm = -kFramesBetween;
  g_waiting[kind]--;
  printf("[Randomizer] Trap %d goes off\n", kind);
  TrapEffects_Start((TrapKind)kind);
}

void SeedTraps_FrameEnd(void) {
  TrapLook_FrameEnd();
  // A receipt that never appeared drops its trap: the item stays where it was.
  g_armed = kNoTrap;
  if (g_unpaid && !ItemIsHeldUp()) g_unpaid = false;
  if (!SeedTraps_Active() || !InFile()) {
    if (WasmTrapsWaiting() != 0) Forget();
    TrapEffects_Stop();
    return;
  }
  StartWaiting();
  TrapEffects_FrameEnd();
}
