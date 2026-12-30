/* @layer core-game-hooks @kind native */
// A fortune teller who sells help in a seed: hints and ways, at prices the seed sets.
//
// What he offers changes with the file, so the host writes his lines and picks what comes next. This
// file holds Link still, shows the line it is given, reports the answer and takes the payment:
//
//   Link asks        -> the greeting, then "asked" with the area he came from
//   a line closed    -> "answered" with the row Link picked
//   the host's order -> a line, a line after the crystal ball, the vendored reading, or the end
//
// A host that does not answer within kPatience frames ends the visit, so Link is never held for good.
// Only the areas the host armed take part (kSeedTables_Gate); everywhere else the vendored code runs.
// The visit itself is session state. What was sold is in the save (SRM_TELLER), so a loaded file
// brings its own count back.
#include "game_hooks_internal.h"
#include "calculation.h"
#include "minigames/seed_tables.h"
#include "pond_toss.h"
#include "save_bytes.h"
#include "shop_payment.h"
#include "teller_visits.h"
#include "session_marks.h"
#include "src/sprite.h"

enum {
  kTellers = 4,
  kPatience = 240,
  kGazeFrames = 160,
  kHealing = 160,  // the vendored reading heals this much
};

// Kept in the sprite's own state byte, far above the vendored steps 0 to 7.
enum {
  kStep_First = 0x20,
  kStep_Waits = 0x20,   // the host owes an order
  kStep_Gazes = 0x21,   // the crystal ball glows before the line
  kStep_Speaks = 0x22,  // a line was opened; this code runs again once it is closed
};

enum { kReport_Asked = 0,
       kReport_Answered = 1,
       kReport_Ended = 2 };

// Zero ends the list. An area is stored plus one, so area 0 can take part.
static uint8 g_area_plus_one[kTellers];
static uint16 g_greeting;
static SESSION_MARK int g_order_message = -1;  // the line the host ordered, not shown yet
static SESSION_MARK bool g_order_gazes, g_order_reads, g_order_ends, g_order_heals;
static SESSION_MARK uint16 g_waited;

static void Report(int what, int value) {
  if (Calculation_IsRunning()) return;
  EM_ASM({
    if (typeof window !== 'undefined' && window.__onTellerVisit) window.__onTellerVisit($0, $1); }, what, value);
}

static void ForgetOrder(void) {
  g_order_message = -1;
  g_order_gazes = g_order_reads = g_order_ends = g_order_heals = false;
  g_waited = 0;
}

static bool TakesPart(uint8 area) {
  if (!(enhanced_features4 & kSeedTables_Gate)) return false;
  for (int i = 0; i < kTellers; i++)
    if (g_area_plus_one[i] == area + 1) return true;
  return false;
}

static void EndVisit(int k) {
  if (g_order_heals) link_hearts_filler = kHealing;
  ForgetOrder();
  flag_is_link_immobilized = 0;
  sprite_graphics[k] = 0;
  sprite_ai_state[k] = 0;
  Report(kReport_Ended, 0);
}

static void Speak(int k, int message) {
  Sprite_ShowMessageUnconditional((uint16)message);
  sprite_ai_state[k] = kStep_Speaks;
}

static void FollowOrder(int k) {
  if (g_order_ends) {
    EndVisit(k);
  } else if (g_order_reads) {
    ForgetOrder();
    FortuneTeller_PerformPseudoScience(k);
    sprite_ai_state[k] = kStep_Speaks;
  } else if (g_order_message >= 0 && g_order_gazes) {
    g_order_gazes = false;
    sprite_delay_main[k] = kGazeFrames;
    sprite_ai_state[k] = kStep_Gazes;
  } else if (g_order_message >= 0) {
    int message = g_order_message;
    ForgetOrder();
    Speak(k, message);
  } else if (++g_waited > kPatience) {
    EndVisit(k);
  }
}

// Two tellers share one room and one entrance, so the area Link came from tells them apart. It is the
// one the game keeps for the way out; the live area index is zero indoors. In a seed that moves doors it
// is the area of their own door.
static uint8 AreaOutside(void) { return GameHook_AreaOfPlace(BYTE(overworld_area_index_exit)); }

bool GameHook_TellerVisit(int k) {
  bool in_visit = sprite_ai_state[k] >= kStep_First;
  if (!TakesPart(AreaOutside())) {
    if (in_visit) EndVisit(k);
    return false;
  }
  switch (sprite_ai_state[k]) {
    case kStep_Waits:
      FollowOrder(k);
      break;
    case kStep_Gazes:
      sprite_graphics[k] = frame_counter >> 4 & 1;
      if (!sprite_delay_main[k]) {
        sprite_graphics[k] = 0;
        sprite_ai_state[k] = kStep_Waits;
      }
      break;
    case kStep_Speaks:
      sprite_ai_state[k] = kStep_Waits;
      Report(kReport_Answered, choice_in_multiselect_box);
      break;
    default:
      sprite_graphics[k] = 0;
      if (Sprite_ShowSolicitedMessage(k, g_greeting) & 0x100) {
        ForgetOrder();
        flag_is_link_immobilized = 1;
        sprite_ai_state[k] = kStep_Waits;
        Report(kReport_Asked, AreaOutside());
      }
      break;
  }
  return true;
}

// The areas whose teller takes part, -1 for none, and the line each of them greets with.
EMSCRIPTEN_KEEPALIVE
void WasmSetTellers(int first, int second, int third, int fourth, int greeting) {
  const int area[kTellers] = {first, second, third, fourth};
  for (int i = 0; i < kTellers; i++)
    g_area_plus_one[i] = area[i] >= 0 && area[i] < 0x80 ? (uint8)(area[i] + 1) : 0;
  g_greeting = (uint16)greeting;
  ForgetOrder();
}

EMSCRIPTEN_KEEPALIVE
void WasmTellerSays(int message, int gazes) {
  g_order_message = message;
  g_order_gazes = gazes != 0;
}

EMSCRIPTEN_KEEPALIVE
void WasmTellerReads(void) { g_order_reads = true; }

EMSCRIPTEN_KEEPALIVE
void WasmTellerEnds(int heals) {
  g_order_ends = true;
  g_order_heals = heals != 0;
}

// Takes a price in one of the shop currencies. Returns 0 and takes nothing when the file cannot pay it.
EMSCRIPTEN_KEEPALIVE
int WasmTellerTakes(int currency, int amount) {
  if (amount <= 0) return 1;
  if (!ShopCanPay((uint8)currency, (uint16)amount)) return 0;
  ShopTakePayment((uint8)currency, (uint16)amount);
  return 1;
}

// A price in items is paid by showing: Link keeps the item. |item| is its receive id (pond_demand_items.c).
EMSCRIPTEN_KEEPALIVE
int WasmTellerSees(int item) { return item >= 0 && item < 0x100 && PondItemHeld((uint8)item); }

EMSCRIPTEN_KEEPALIVE
int WasmGetTellerByte(int at) { return at >= 0 && at < SRM_TELLER_COUNT ? g_ram[SRM_TELLER + at] : 0; }

EMSCRIPTEN_KEEPALIVE
void WasmSetTellerByte(int at, int value) {
  if (at >= 0 && at < SRM_TELLER_COUNT) g_ram[SRM_TELLER + at] = (uint8)value;
}
