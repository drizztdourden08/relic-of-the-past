/* @layer core-game-hooks @kind native */
// One list of results per minigame, made by the seed (kSeedTables_Gate).
//
// Luck, a chance, a sure win and what the other chests hold are all the same thing here: a list, read
// from the front, with the number of results already read kept in the save. So every player of a seed
// meets the same results in the same order, and loading a save state does not change them. After its
// end the last |tail| results come again and again, and they never hold an item of the seed.
//
// An item is only gone once it was handed over. The digging game lays it on the ground first, and the
// player can leave without it, so the bit of the item is written at the hand-over and an item without
// its bit is owed: it is the next result, before the list goes on.
//
// The lists are session state the host arms again from the seed. With the gate closed or no list armed,
// nothing here is read and the vendored roll runs.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "save_bytes.h"
#include "seed_tables.h"
#include "minigame_lists.h"

enum { kMaxResults = 1024 };

typedef struct {
  uint8 results[kMaxResults];
  int length, tail;
} MinigameList;

typedef struct {
  bool armed;
  uint8 new_item;
  int16 msg, fire_id;
} MinigameItem;

static MinigameList g_lists[kMinigames];
static MinigameItem g_items[kMinigames][kMinigame_MaxItems];

// The games in the clearing keep their word of items and their count in bytes of their own, and the count
// is one byte. Their lists are short enough for it: past its end the count goes back by whole tails.
enum { kItemBits = (1 << kMinigame_MaxItems) - 1,
       kGrove_Tail = 64,
       kGrove_MaxResults = 256 - kGrove_Tail };

static uint16 *ItemsGiven(int game) {
  int at = Minigame_InGrove(game) ? SRM_GROVE_WON + (game - kMinigame_GroveBall) * 2 : SRM_MINIGAME_ITEMS_GIVEN + game * 2;
  return (uint16 *)(g_ram + at);
}

static int ResultsRead(int game) {
  if (Minigame_InGrove(game)) return g_ram[SRM_GROVE_RESULTS_READ + game - kMinigame_GroveBall];
  return *(uint16 *)(g_ram + SRM_MINIGAME_RESULTS_READ + game * 2);
}

static void CountResult(int game) {
  int read = ResultsRead(game) + 1;
  if (Minigame_InGrove(game)) g_ram[SRM_GROVE_RESULTS_READ + game - kMinigame_GroveBall] = (uint8)(read > 0xff ? kGrove_MaxResults : read);
  else if (read <= 0xffff) *(uint16 *)(g_ram + SRM_MINIGAME_RESULTS_READ + game * 2) = (uint16)read;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearMinigameLists(void) {
  memset(g_lists, 0, sizeof(g_lists));
  memset(g_items, 0, sizeof(g_items));
}

// One byte per result (minigame_lists.h), and how many of the last ones repeat after the end.
EMSCRIPTEN_KEEPALIVE
int WasmSetMinigameList(int game, const uint8 *bytes, int len, int tail) {
  if (game < 0 || game >= kMinigames || bytes == NULL) return SeedRefusal_Tell(kSeedTable_Minigames);
  if (len <= 0 || len > kMaxResults || tail <= 0 || tail > len) return SeedRefusal_Tell(kSeedTable_Minigames);
  if (Minigame_InGrove(game) && (len > kGrove_MaxResults || kGrove_Tail % tail != 0)) return SeedRefusal_Tell(kSeedTable_Minigames);
  for (int i = 0; i < len; i++) {
    bool gives = bytes[i] < kResult_Ids || bytes[i] >= kResult_Bee;
    if (!gives && !(Result_IsItem(bytes[i]) && i < len - tail)) return SeedRefusal_Tell(kSeedTable_Minigames);
  }
  memcpy(g_lists[game].results, bytes, (size_t)len);
  g_lists[game].length = len;
  g_lists[game].tail = tail;
  return 1;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetMinigameItem(int game, int number, int new_item, int msg, int fire_id) {
  if (game < 0 || game >= kMinigames || number < 0 || number >= kMinigame_MaxItems) return SeedRefusal_Tell(kSeedTable_Minigames);
  // The item of another player is asked on the requested gate: the latched one follows a frame later.
  if (new_item >= kResult_Ids && !GameHook_IsVirtualGrantId(new_item) && !GameHook_ForeignSentinelRequested(new_item)) return SeedRefusal_Tell(kSeedTable_Minigames);
  g_items[game][number] = (MinigameItem){true, (uint8)new_item, (int16)msg, (int16)fire_id};
  return 1;
}

bool MinigameList_On(int game) {
  return (enhanced_features4 & kSeedTables_Gate) != 0 && game < kMinigames && g_lists[game].length > 0;
}

bool MinigameItem_Given(int game, int number) {
  return (*ItemsGiven(game) >> number & 1) != 0;
}

static int ItemOwed(int game, uint16 lying) {
  const MinigameList *list = &g_lists[game];
  int read = ResultsRead(game) < list->length ? ResultsRead(game) : list->length;
  for (int i = 0; i < read; i++) {
    if (!Result_IsItem(list->results[i])) continue;
    int number = list->results[i] - kResult_Item;
    if (!MinigameItem_Given(game, number) && !(lying >> number & 1)) return list->results[i];
  }
  return -1;
}

int MinigameList_Next(int game, uint16 lying) {
  const MinigameList *list = &g_lists[game];
  int owed = ItemOwed(game, lying);
  if (owed >= 0) return owed;
  int at = ResultsRead(game);
  CountResult(game);
  if (at >= list->length) at = list->length - list->tail + (at - list->length) % list->tail;
  int result = list->results[at];
  if (!Result_IsItem(result)) return result < kResult_Ids ? GameHook_RetroMinigamePrize((uint8)result) : result;
  // A file can be older than its count: an item that was given is never given again.
  return MinigameItem_Given(game, result - kResult_Item) ? kResult_Nothing : result;
}

int MinigameItem_Picture(int game, int number) {
  const MinigameItem *item = &g_items[game][number];
  return item->armed ? item->new_item : -1;
}

uint8 MinigameItem_Give(int game, int number) {
  const MinigameItem *item = &g_items[game][number];
  *ItemsGiven(game) |= 1 << number;
  if (item->msg >= 0) GameHook_ArmReceiptMessageIfClear(item->msg);
  uint8 grant = GameHook_ResolveGrantItem(item->new_item);
  if (item->msg < 0) GameHook_ArmReceiptClassMessage(grant, kReceiptMsg_Generic);
  GameHook_NotifyOverrideFired(item->fire_id);
  printf("[Randomizer] Minigame %d gave item %d: 0x%02x\n", game, number, grant);
  return grant;
}

bool MinigameList_HandOver(int game, int result) {
  if (!Result_IsItem(result) && result >= kResult_Ids) return false;
  uint8 grant = Result_IsItem(result) ? MinigameItem_Give(game, result - kResult_Item) : (uint8)result;
  item_receipt_method = 0;
  GameHook_NpcOverrideBypassOnce();
  Link_ReceiveItem(grant, 0);
  return true;
}

// What the save says about |game|, for the host's own reads: results read, items given.
EMSCRIPTEN_KEEPALIVE
int WasmMinigameResultsRead(int game) {
  return game >= 0 && game < kMinigames ? ResultsRead(game) : 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmMinigameItemsGiven(int game) {
  return game >= 0 && game < kMinigames ? *ItemsGiven(game) & kItemBits : 0;
}
