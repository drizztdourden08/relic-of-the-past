/* @layer core-game-hooks @kind native */
// The items a seed lets a new file begin with (start_items.c).
#ifndef START_ITEMS_H
#define START_ITEMS_H

#include "src/types.h"

// Credits |item| to its own dungeon with no receipt (dungeon_item_grants.c).
void DungeonItem_GiveSilently(uint8 item);

// Frame end (GameHook_ModuleFrameEnd): hands the items over once per file, without a word.
void StartItems_FrameEnd(void);

#endif  // START_ITEMS_H
