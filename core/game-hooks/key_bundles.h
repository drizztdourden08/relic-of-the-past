/* @layer core-game-hooks @kind native */
// One item that stands for many keys: a ring with every small key of one dungeon, and the two
// Skeleton Keys (key_bundles.c).
//
//   0xA0-0xAD  Key Ring of palace index 0-13
//   0xCE       Skeleton Key, every small key of every dungeon
//   0xDE       Skeleton Key for big locks, every big key
//
// The last two take the palace index 14, which is never a dungeon, in the blocks of the small and the
// big keys (dungeon_item_ids.h). The TS mirror is packages/game-data/src/data/key-bundles/.
#ifndef KEY_BUNDLES_H
#define KEY_BUNDLES_H

#include "src/types.h"

#define KEY_BUNDLE_RING_FIRST 0xA0
#define KEY_BUNDLE_SKELETON 0xCE
#define KEY_BUNDLE_SKELETON_BIG 0xDE

bool KeyBundle_IsId(uint8 item);

// The native item the bundle draws and is received as: a small key or a big key.
uint8 KeyBundle_NativeOf(uint8 item);

// Adds every small key of the bundle but one, and returns the count the receipt adds the last one to.
// |live| is the count of the dungeon the player is in, |live_slot| its slot or -1.
uint8 *KeyBundle_Fill(uint8 item, uint8 *live, int live_slot);

#endif  // KEY_BUNDLES_H
