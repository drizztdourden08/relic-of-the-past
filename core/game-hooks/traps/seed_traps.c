/* @layer core-game-hooks @kind native */
// Traps of a seed, under the shared gate of the seed's tables.
//
// A trap is an item like any other: a chest, a shelf, a person or the delivery of an online room holds its
// id. The receipt is the magic refill with an empty payout, the same road another player's item takes
// (foreign_item.c), so the location is done and nothing enters the bag. The trap itself then waits here
// until Link stands free, and starts one at a time: no trap goes off in a text box, a cutscene, a door,
// the water or while an item is held up.
//
// What waits belongs to the file it was received in: it lies in the save bytes (save_bytes.h), like the items
// and the count of an online room. Loading a save brings back what that save still had to play out, and no
// trap follows Link out of the save it came from.
#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "save_bytes.h"
#include "traps/seed_traps.h"
#include "session_marks.h"

enum { kNoTrap = -1,
       kCalmFrames = 24,
       kFramesBetween = 90,
       kMostWaiting = 99,
       kHoldUpReceipt = 0x22,
       kAncillas = 10 };

static bool g_set;
static SESSION_MARK int g_armed = kNoTrap;
static SESSION_MARK bool g_from_room;  // the armed trap comes by delivery
static SESSION_MARK int g_calm;

#define traps_waiting ((uint8 *)(g_ram + SRM_TRAPS_WAITING))
// The trap whose receipt is up, its kind plus one: the refill it goes through comes at its end, and is empty.
#define trap_held (*(uint8 *)(g_ram + SRM_TRAP_HELD))
_Static_assert(SRM_TRAPS_WAITING_COUNT == kTrapKinds, "one waiting count per kind of trap");

bool SeedTraps_Active(void) {
  return g_set && (enhanced_features4 & kSeedTables_Gate) != 0;
}

// Ends what runs now. What waits stays with its file.
static void Rest(void) {
  g_armed = kNoTrap;
  g_from_room = false;
  g_calm = 0;
  TrapEffects_Stop();
}

static void TakeBackUncounted(void) {
  int kind = TrapOnline_TakeBack();
  if (kind != kNoTrap && traps_waiting[kind] > 0) traps_waiting[kind]--;
}

void SeedTraps_StateLoaded(void) {
  Rest();
  TakeBackUncounted();
  TrapLook_StateLoaded(trap_held);
}

EMSCRIPTEN_KEEPALIVE
void WasmSetTraps(int bees, int seconds, int take) {
  g_set = true;
  TrapEffects_Set(bees, seconds, take);
}

EMSCRIPTEN_KEEPALIVE
void WasmClearTraps(void) {
  g_set = false;
  Rest();
}

// The traps that wait for a calm moment, for a test and for the host.
EMSCRIPTEN_KEEPALIVE
int WasmTrapsWaiting(void) {
  int count = 0;
  for (int i = 0; i < kTrapKinds; i++) count += traps_waiting[i];
  return count;
}

uint8 SeedTraps_Resolve(uint8 item) {
  if (!GrantSeamOpen()) return kTrapReceipt;
  g_armed = item - kTrapFirstId;
  printf("[Randomizer] Trap %d picked up\n", g_armed);
  return kTrapReceipt;
}

void SeedTraps_Delivered(void) {
  g_from_room = g_armed != kNoTrap;
}

bool SeedTraps_ReceiptPaysNothing(uint8 item) {
  return trap_held != 0 && item == kTrapReceipt;
}

void SeedTraps_TilesDecoded(uint8 item) {
  if (g_armed == kNoTrap || item != kTrapReceipt) return;
  if (g_from_room) {
    TakeBackUncounted();
    TrapOnline_Note(g_armed);
  }
  if (traps_waiting[g_armed] < kMostWaiting) traps_waiting[g_armed]++;
  trap_held = (uint8)(g_armed + 1);
  TrapLook_Bind((uint8)(kTrapFirstId + g_armed));
  g_armed = kNoTrap;
}

static bool InFile(void) {
  return main_module_index >= MODULE_PRE_DUNGEON && main_module_index != MODULE_ATTRACT;
}

static int NextWaiting(void) {
  for (int i = 0; i < kTrapKinds; i++)
    if (traps_waiting[i]) return i;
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
  traps_waiting[kind]--;
  printf("[Randomizer] Trap %d goes off\n", kind);
  TrapEffects_Start((TrapKind)kind);
}

void SeedTraps_FrameEnd(void) {
  TrapLook_FrameEnd();
  // A receipt that never appeared drops its trap: the item stays where it was.
  g_armed = kNoTrap;
  g_from_room = false;
  if (trap_held != 0 && !ItemIsHeldUp()) trap_held = 0;
  if (!SeedTraps_Active() || !InFile()) {
    Rest();
    return;
  }
  StartWaiting();
  TrapEffects_FrameEnd();
}
