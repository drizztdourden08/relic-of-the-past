/* @layer core-game-hooks @kind native */
// A Key Ring and the Skeleton Keys, under the gate of the dungeon items (dungeon_item_grants.c).
//
// A bundle is worth exactly the locks it opens: a ring adds one small key per lock of its dungeon, a
// Skeleton Key does so for all of them, and the big one sets every big key bit. Doors, the count in the
// HUD and the save file then work as they always do, and no byte of the save is new.
#include "game_hooks_internal.h"
#include "dungeon_item_ids.h"
#include "key_bundles.h"

// Small key locks by palace index. The first castle has the indices 0 and 1 and one count, in slot 0.
static const uint8 kLocksOfPalace[DUNGEON_ITEM_PALACE_COUNT] = {4, 0, 2, 4, 4, 6, 6, 6, 5, 6, 1, 3, 6, 8};

enum { kMostKeys = 99 };

static bool IsRing(uint8 item) {
  return item >= KEY_BUNDLE_RING_FIRST && item < KEY_BUNDLE_RING_FIRST + DUNGEON_ITEM_PALACE_COUNT;
}

bool KeyBundle_IsId(uint8 item) {
  return IsRing(item) || item == KEY_BUNDLE_SKELETON || item == KEY_BUNDLE_SKELETON_BIG;
}

uint8 KeyBundle_NativeOf(uint8 item) {
  return kDungeonItemNativeId[item == KEY_BUNDLE_SKELETON_BIG ? 1 : 0];
}

static uint8 *CountOf(int slot, uint8 *live, int live_slot) {
  return slot == live_slot ? live : &link_keys_earned_per_dungeon[slot];
}

uint8 *KeyBundle_Fill(uint8 item, uint8 *live, int live_slot) {
  int first = IsRing(item) ? item - KEY_BUNDLE_RING_FIRST : 0;
  int last = IsRing(item) ? first : DUNGEON_ITEM_PALACE_COUNT - 1;
  if (first == 1) first = last = 0;
  for (int slot = first; slot <= last; slot++) {
    uint8 *count = CountOf(slot, live, live_slot);
    int keys = *count + kLocksOfPalace[slot] - (slot == first ? 1 : 0);
    *count = (uint8)(keys < kMostKeys ? keys : kMostKeys);
  }
  return CountOf(first, live, live_slot);
}
