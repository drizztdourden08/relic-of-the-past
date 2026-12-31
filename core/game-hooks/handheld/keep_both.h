/* @layer core-game-hooks @kind native */
// Both items of a shared slot stay in normal play too: the Shovel beside the Flute, the blue boomerang
// beside the red one. The slots themselves are shared_slots.c, which a seed opens for every pair.
#ifndef HANDHELD_KEEP_BOTH_H
#define HANDHELD_KEEP_BOTH_H

#include "src/types.h"

/** True while the slot of |hud_item| keeps both its items, by a seed or by the option. */
bool SharedSlot_KeepsBoth(int hud_item);

/** The kShared_* bits |held|, with the items that normal play took away for a better one. */
uint8 SharedSlots_WithKept(uint8 held);

/** What the menus of the host may offer to swap: kShared_* bits. */
uint8 SharedSlots_ForHost(void);

/** The flute byte as the people of the story read it, also while the Shovel is in hand. */
uint8 GameHook_FluteOwned(void);

#endif  // HANDHELD_KEEP_BOTH_H
