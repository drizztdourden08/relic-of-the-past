/* @layer core-game-hooks @kind native */
// Universal keys: one count of small keys for all dungeons, under the shared gate of the seed's tables.
//
// The game keeps a count per dungeon and loads the one of the dungeon the player is in. While a seed asks
// for shared keys, this file writes the same count to every dungeon at the end of each frame, so whichever
// the game loads next is the shared one. Doors, the HUD and the save file stay as they are and no byte of
// the save is new. Off, nothing is written.
#include "game_hooks_internal.h"
#include "dungeon_item_ids.h"
#include "minigames/seed_tables.h"
#include "universal_keys.h"

enum { kNoDungeonLoaded = 0xff };

static bool g_shared;

EMSCRIPTEN_KEEPALIVE
void WasmSetUniversalKeys(int on) {
  g_shared = on != 0;
}

bool UniversalKeys_Active(void) {
  return g_shared && (enhanced_features4 & kSeedTables_Gate) != 0;
}

int UniversalKeys_Slot(int live_slot) {
  return live_slot >= 0 && link_num_keys != kNoDungeonLoaded ? live_slot : 0;
}

static bool FileInPlay(void) {
  return main_module_index >= MODULE_PRE_DUNGEON && main_module_index != MODULE_ATTRACT && main_module_index < MODULE_TRIFORCE_ROOM;
}

void UniversalKeys_FrameEnd(int live_slot) {
  if (!UniversalKeys_Active() || !FileInPlay()) return;
  bool in_dungeon = live_slot >= 0 && link_num_keys != kNoDungeonLoaded;
  uint8 count = in_dungeon ? link_num_keys : link_keys_earned_per_dungeon[0];
  memset(link_keys_earned_per_dungeon, count, DUNGEON_ITEM_PALACE_COUNT);
}
