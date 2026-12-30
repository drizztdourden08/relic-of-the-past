/* @layer core-game-hooks @kind native */
// A trap that an online room sent. The host counts an item of the room only when its receipt is over, so a
// save made while Link holds the trap up has the trap and not the count. The room then sends it once more
// to whoever loads that save. The file therefore keeps which trap came and what the count was, and as long
// as the count has not moved the trap is taken back: the one that comes again is the one he gets.
//
// Zero in a file that belongs to no room, and nothing is taken back there.
#include "game_hooks_internal.h"
#include "save_bytes.h"
#include "traps/seed_traps.h"

// The trap that came last, its kind plus one, and the count of the room at that moment.
#define sent_trap (*(uint8 *)(g_ram + SRM_TRAP_SENT))
#define sent_at (*(uint16 *)(g_ram + SRM_TRAP_SENT_AT))
#define received_count (*(uint16 *)(g_ram + SRM_AP_RECEIVED_INDEX))

static bool InRoom(void) {
  const uint8 *hash = g_ram + SRM_AP_ROOM_HASH;
  for (int i = 0; i < SRM_AP_ROOM_HASH_COUNT; i++)
    if (hash[i]) return true;
  return false;
}

int TrapOnline_TakeBack(void) {
  int kind = sent_trap - 1;
  bool uncounted = kind >= 0 && kind < kTrapKinds && InRoom() && received_count == sent_at;
  if (sent_trap != 0) sent_trap = 0;
  return uncounted ? kind : -1;
}

void TrapOnline_Note(int kind) {
  if (!InRoom()) return;
  sent_trap = (uint8)(kind + 1);
  sent_at = received_count;
}
