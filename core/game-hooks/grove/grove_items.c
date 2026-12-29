/* @layer core-game-hooks @kind native */
// The items of a seed a host hands over: each waits behind a number of rounds won in a row, up to ten in
// a game. The save remembers what was handed over (SRM_GROVE_ITEMS), and the host hears of each through
// the same report as every other placed item. Without a seed's list nothing here does anything.
#include "grove_internal.h"

enum {
  kMostItems = 10,
  kFirstBit = 0,
  kFirstBitDark = 12,
};

typedef struct GroveItem {
  uint8 round, new_item;
  int16 msg, fire_id;
} GroveItem;

static GroveItem g_items[2][kMostItems];
static uint8 g_counts[2];

static uint8 *TakenByte(int bit) { return &g_ram[SRM_GROVE_ITEMS + (bit >> 3)]; }

static bool Taken(bool dark, int i) {
  int bit = i + (dark ? kFirstBitDark : kFirstBit);
  return *TakenByte(bit) >> (bit & 7) & 1;
}

static void Take(bool dark, int i) {
  int bit = i + (dark ? kFirstBitDark : kFirstBit);
  *TakenByte(bit) |= (uint8)(1 << (bit & 7));
}

void GroveItems_Clear(void) { memset(g_counts, 0, sizeof(g_counts)); }

// Hands over a placed item: a line of its own on the receipt, and a virtual id becomes what it gives.
static void Grant(const GroveItem *item) {
  if (GameHook_ForeignSentinelStranded(item->new_item)) return;
  item_receipt_method = 0;
  if (item->msg >= 0) GameHook_ArmReceiptMessageIfClear(item->msg);
  uint8 grant = GameHook_ResolvePrizeItem(GameHook_ResolveGrantItem(item->new_item));
  if (item->msg < 0) GameHook_ArmReceiptClassMessage(grant, kReceiptMsg_Generic);
  GameHook_NpcOverrideBypassOnce();
  GameHook_OweScriptedPay();
  Link_ReceiveItem(grant, 0);
}

// Hands over the next item that waits for |round| rounds or fewer. False when none is left.
bool GroveItems_Give(bool dark, int round) {
  for (int i = 0; i < g_counts[dark]; i++) {
    const GroveItem *item = &g_items[dark][i];
    if (item->round > round || Taken(dark, i)) continue;
    Take(dark, i);
    GameHook_NotifyOverrideFired(item->fire_id);
    Grant(item);
    return true;
  }
  return false;
}

// Puts item |new_item| behind |round| rounds of a game, the ball's (0) or the pots' (1). Its place in the
// list is its bit in the save, so the host arms the list in the same order every time.
EMSCRIPTEN_KEEPALIVE
int WasmAddGroveItem(int game, int round, int new_item, int msg, int fire_id) {
  uint8 item = (uint8)new_item;
  if (game < 0 || game > 1 || g_counts[game] >= kMostItems || round < 1) return 0;
  if (item >= 76 && !GameHook_IsVirtualGrantId(item) && !GameHook_IsPrizeGrantId(item) && !GameHook_ForeignSentinelRequested(item)) {
    printf("[Randomizer] Grove item refused: 0x%02x has no receipt\n", item);
    return 0;
  }
  g_items[game][g_counts[game]++] = (GroveItem){(uint8)round, item, (int16)msg, (int16)fire_id};
  return 1;
}

// Whether item |index| of a game was handed over in this file.
EMSCRIPTEN_KEEPALIVE
int WasmGroveItemTaken(int game, int index) {
  return game >= 0 && game <= 1 && index >= 0 && index < kMostItems && Taken(game != 0, index);
}
