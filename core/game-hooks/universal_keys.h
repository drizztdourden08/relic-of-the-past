/* @layer core-game-hooks @kind native */
// One kind of small key for every dungeon (universal_keys.c).
#ifndef UNIVERSAL_KEYS_H
#define UNIVERSAL_KEYS_H

#include "src/types.h"

// The receive id of the shared key: the small key block with the palace index 15, which is never a
// dungeon (dungeon_item_ids.h). Mirror: packages/game-data/src/data/key-bundles/.
#define UNIVERSAL_KEY_ID 0xCF

// Whether the seed in play shares one count of small keys.
bool UniversalKeys_Active(void);

// The slot whose count a shared key goes to: |live_slot| while a dungeon is loaded, else the first.
int UniversalKeys_Slot(int live_slot);

// Frame end (GameHook_ModuleFrameEnd): every dungeon holds the same count.
void UniversalKeys_FrameEnd(int live_slot);

#endif  // UNIVERSAL_KEYS_H
