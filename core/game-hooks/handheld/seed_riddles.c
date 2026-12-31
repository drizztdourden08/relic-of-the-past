/* @layer core-game-hooks @kind native */
// The ten riddles as places of a seed.
//
// The host arms one item a riddle. No byte of its own keeps what was given: the save counts the riddles
// in order, so every riddle below the one that is asked is solved and has given its item. The host reads
// that count for the tracker and for the other players.
//
// Gate: the shared one of the seed's tables. With it closed the talk is the original one.
#include "seed_riddles.h"

#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "save_bytes.h"

enum { kRiddles = 10,
       kAskedMask = 0x0f };

typedef struct {
  bool armed;
  uint8 new_item;
  int16 msg, fire_id;
} RiddleItem;

static RiddleItem g_items[kRiddles];
static bool g_last_teaches = true;

bool SeedRiddles_InPlay(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearSeedRiddles(void) {
  memset(g_items, 0, sizeof(g_items));
  g_last_teaches = true;
}

EMSCRIPTEN_KEEPALIVE
void WasmSetRiddleItem(int riddle, int new_item, int msg, int fire_id) {
  if (riddle < 1 || riddle > kRiddles) return;
  g_items[riddle - 1] = (RiddleItem){true, (uint8)new_item, (int16)msg, (int16)fire_id};
}

EMSCRIPTEN_KEEPALIVE
void WasmSetRiddleTeaches(int teaches) {
  g_last_teaches = teaches != 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmRiddlesSolved(void) {
  int asked = g_ram[SRM_RIDDLES] & kAskedMask;
  return asked > 0 ? asked - 1 : 0;
}

bool SeedRiddles_LastTeaches(void) {
  return !SeedRiddles_InPlay() || g_last_teaches;
}

bool SeedRiddles_Give(int riddle) {
  if (!SeedRiddles_InPlay() || riddle < 1 || riddle > kRiddles || !g_items[riddle - 1].armed) return false;
  const RiddleItem *item = &g_items[riddle - 1];
  if (GameHook_ForeignSentinelStranded(item->new_item)) return false;
  if (item->msg >= 0) GameHook_ArmReceiptMessageIfClear(item->msg);
  uint8 grant = GameHook_ResolveGrantItem(item->new_item);
  if (item->msg < 0) GameHook_ArmReceiptClassMessage(grant, kReceiptMsg_Generic);
  item_receipt_method = 0;
  // The assigned item must not be re-substituted by the receive-seam table.
  GameHook_NpcOverrideBypassOnce();
  Link_ReceiveItem(grant, 0);
  GameHook_NotifyOverrideFired(item->fire_id);
  printf("[Randomizer] Riddle %d -> 0x%02x\n", riddle, item->new_item);
  return true;
}
