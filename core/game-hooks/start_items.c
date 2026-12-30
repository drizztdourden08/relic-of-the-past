/* @layer core-game-hooks @kind native */
// The items a seed lets a new file begin with, under the shared gate of the seed's tables.
//
// The host arms the list again on every start of the profile, so the file itself remembers that it got
// them: SRM_START_ITEMS_GIVEN (save_bytes.h). The byte is written together with the items and rewinds
// with them, so a file or a save state holds either both or neither. An empty list writes nothing.
//
// The ids are the ones an assigned item has (dungeon_item_ids.h, start_gear.c, start_gear_tiers.c). Nothing is held up and no text opens.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "dungeon_item_ids.h"
#include "minigames/seed_tables.h"
#include "save_bytes.h"
#include "start_items.h"

enum { kMostStartItems = 128 };

#define srm_start_items_given (*(uint8 *)(g_ram + SRM_START_ITEMS_GIVEN))

static uint8 g_items[kMostStartItems];
static int g_count;
static uint16 g_rupees;
static uint8 g_bombs;
static uint8 g_arrows;

EMSCRIPTEN_KEEPALIVE
void WasmClearStartItems(void) {
  g_count = 0;
  g_rupees = 0;
  g_bombs = 0;
  g_arrows = 0;
}

// The rupees in the wallet at the start.
EMSCRIPTEN_KEEPALIVE
void WasmSetStartRupees(int rupees) {
  g_rupees = (uint16)clampi(rupees, 0, 999);
}

// The bombs and arrows in the bag at the start, never more than the bag holds.
EMSCRIPTEN_KEEPALIVE
void WasmSetStartAmmo(int bombs, int arrows) {
  g_bombs = (uint8)clampi(bombs, 0, 99);
  g_arrows = (uint8)clampi(arrows, 0, 99);
}

static bool IsStartItem(int item) {
  if (item < 0 || item > 0xff) return false;
  uint8 id = (uint8)item;
  return GameHook_IsDungeonItemGrantId(id) || StartGear_Holds(id) || StartTiers_Holds(id);
}

static void GiveStartItem(uint8 item) {
  if (StartGear_Give(item) || StartTiers_Give(item)) return;
  DungeonItem_GiveSilently(item);
}

// Adds one item to the list. Returns 1 when it is an item the core can hand over in silence.
EMSCRIPTEN_KEEPALIVE
int WasmAddStartItem(int item) {
  if (g_count >= kMostStartItems || !IsStartItem(item)) return SeedRefusal_Tell(kSeedTable_Start);
  g_items[g_count++] = (uint8)item;
  return 1;
}

static bool FileInPlay(void) {
  return main_module_index >= MODULE_PRE_DUNGEON && main_module_index != MODULE_ATTRACT && main_module_index < MODULE_TRIFORCE_ROOM;
}

// A bow that has arrows is another value of the same byte (1 and 3 without, 2 and 4 with).
static void RefreshBag(void) {
  if ((link_item_bow & 1) && link_num_arrows > 0) link_item_bow++;
  Hud_RefreshIcon();
}

// Hands one item over at once: what an online server says a slot begins with. Returns 1 when it did.
EMSCRIPTEN_KEEPALIVE
int WasmGiveStartItem(int item) {
  if (!(enhanced_features4 & kSeedTables_Gate) || !FileInPlay() || !IsStartItem(item)) return 0;
  GiveStartItem((uint8)item);
  RefreshBag();
  return 1;
}

static void FillBag(void) {
  link_item_bombs = (uint8)clampi(link_item_bombs + g_bombs, 0, GameHook_CapacityMax(0, link_bomb_upgrades));
  link_num_arrows = (uint8)clampi(link_num_arrows + g_arrows, 0, GameHook_CapacityMax(1, link_arrow_upgrades));
}

static bool NothingToGive(void) {
  return g_count == 0 && g_rupees == 0 && g_bombs == 0 && g_arrows == 0;
}

void StartItems_FrameEnd(void) {
  if (NothingToGive() || !(enhanced_features4 & kSeedTables_Gate) || srm_start_items_given || !FileInPlay()) return;
  for (int i = 0; i < g_count; i++) GiveStartItem(g_items[i]);
  FillBag();
  RefreshBag();
  link_rupees_goal = (uint16)clampi(link_rupees_goal + g_rupees, 0, 0xffff);
  srm_start_items_given = 1;
  printf("[Randomizer] Start items handed over: %d\n", g_count);
}
