/* @layer core-game-hooks @kind native */
// The items of a seed the player has seen: lying in the open, or on a shelf.
//
// The seams that draw a substituted item call in here, so an item counts as seen when the game really
// showed its picture, and a shelf counts for the good that lies on it now. Each completion id is told
// to the host once per session. The host keeps what it was told; nothing here is part of a save.
//
// A trap lies there as something else. The host is told what it looked like, so it never shows more
// than the player saw.
#include "game_hooks_internal.h"
#include "seen_items.h"
#include "src/sprite.h"
#include "traps/seed_traps.h"

enum { kSeenIds = 1024,
       kNoLook = -1,
       kViewWidth = 256,
       kViewHeight = 224,
       kHalfItem = 8 };

static uint8 g_seen[kSeenIds / 8];

EMSCRIPTEN_KEEPALIVE
void WasmClearSeenItems(void) {
  memset(g_seen, 0, sizeof(g_seen));
}

static bool IsInView(int k) {
  int x = (int16)(Sprite_GetX(k) - BG2HOFS_copy2) + kHalfItem;
  int y = (int16)(Sprite_GetY(k) - BG2VOFS_copy2) + kHalfItem;
  return x >= 0 && x < kViewWidth && y >= 0 && y < kViewHeight;
}

void SeenItems_Note(int k, int grant, int fire_id) {
  if (fire_id < 0 || fire_id >= kSeenIds) return;
  uint8 bit = (uint8)(1 << (fire_id & 7));
  if ((g_seen[fire_id >> 3] & bit) || !IsInView(k)) return;
  g_seen[fire_id >> 3] |= bit;
  int look = SeedTraps_IsTrapId((uint8)grant) ? TrapLook_Of((uint8)grant) : kNoLook;
  EM_ASM({
    if (typeof window !== 'undefined' && window.__onItemSeen) {
      window.__onItemSeen($0, $1);
    } }, fire_id, look);
}
