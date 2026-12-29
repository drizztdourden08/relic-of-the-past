/* @layer core-game-hooks @kind native */
// The items a seed lets a new file begin with (start_items.c).
#ifndef START_ITEMS_H
#define START_ITEMS_H

#include "src/types.h"

// A piece of gear a file may begin with, by its native receive id (start_gear.c).
bool StartGear_Holds(uint8 item);
bool StartGear_Give(uint8 item);

// The start items with levels or a shared place, by the id an assigned item has (start_gear_tiers.c).
bool StartTiers_Holds(uint8 item);
bool StartTiers_Give(uint8 item);

// The rungs the next pickup of a progressive capacity id climbs (capacity_progressive.c).
int GameHook_ProgressiveCapacityRungs(uint8 item);

// Credits |item| to its own dungeon with no receipt (dungeon_item_grants.c).
void DungeonItem_GiveSilently(uint8 item);

// Frame end: one key count for all dungeons in a seed with universal keys (universal_keys.c).
void DungeonItem_FrameEnd(void);

// Frame end (GameHook_ModuleFrameEnd): hands the items over once per file, without a word.
void StartItems_FrameEnd(void);

#endif  // START_ITEMS_H
