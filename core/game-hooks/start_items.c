/* @layer core-game-hooks @kind native */
// The items a seed lets a new file begin with, under the shared gate of the seed's tables.
//
// The host arms the list again on every start of the profile, so the file itself remembers that it got
// them: SRM_START_ITEMS_GIVEN (save_bytes.h). The byte is written together with the items and rewinds
// with them, so a file or a save state holds either both or neither. An empty list writes nothing.
//
// The ids are the ones an assigned item has (dungeon_item_ids.h, start_gear.c). Nothing is held up and no text opens.
#include "game_hooks_internal.h"
#include "dungeon_item_ids.h"
#include "minigames/seed_tables.h"
#include "save_bytes.h"
#include "start_items.h"

enum { kMostStartItems = 128 };

#define srm_start_items_given (*(uint8 *)(g_ram + SRM_START_ITEMS_GIVEN))

static uint8 g_items[kMostStartItems];
static int g_count;
static uint16 g_rupees;

EMSCRIPTEN_KEEPALIVE
void WasmClearStartItems(void) {
  g_count = 0;
  g_rupees = 0;
}

// The rupees in the wallet at the start.
EMSCRIPTEN_KEEPALIVE
void WasmSetStartRupees(int rupees) {
  g_rupees = (uint16)clampi(rupees, 0, 999);
}

// Adds one item to the list. Returns 1 when it is an item the core can hand over in silence.
EMSCRIPTEN_KEEPALIVE
int WasmAddStartItem(int item) {
  if (g_count >= kMostStartItems || item < 0 || item > 0xff || !(GameHook_IsDungeonItemGrantId((uint8)item) || StartGear_Holds((uint8)item)))
    return 0;
  g_items[g_count++] = (uint8)item;
  return 1;
}

static bool FileInPlay(void) {
  return main_module_index >= MODULE_PRE_DUNGEON && main_module_index != MODULE_ATTRACT && main_module_index < MODULE_TRIFORCE_ROOM;
}

void StartItems_FrameEnd(void) {
  if ((g_count == 0 && g_rupees == 0) || !(enhanced_features4 & kSeedTables_Gate) || srm_start_items_given || !FileInPlay()) return;
  for (int i = 0; i < g_count; i++)
    if (!StartGear_Give(g_items[i])) DungeonItem_GiveSilently(g_items[i]);
  link_rupees_goal = (uint16)clampi(link_rupees_goal + g_rupees, 0, 0xffff);
  srm_start_items_given = 1;
  printf("[Randomizer] Start items handed over: %d\n", g_count);
}
