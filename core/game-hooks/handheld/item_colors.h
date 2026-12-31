/* @layer core-game-hooks @kind native */
// The colors the second cartridge gives some items of the HUD and the item menu (kHandheld_HandheldItemColors).
#ifndef HANDHELD_ITEM_COLORS_H
#define HANDHELD_ITEM_COLORS_H

#include "../sprite_replace_table.h"

/** The pictures of those items, none while the option is off. Call site: ReplaceIcons_HandOver
 *  (sprite_replace_icons.c), which lays them over the game's own cells for the length of a draw. */
const ReplaceIcon *ItemColors_Icons(int *count_out);

#endif  // HANDHELD_ITEM_COLORS_H
