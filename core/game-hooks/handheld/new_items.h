/* @layer core-game-hooks @kind native */
// What comes with an item Link gets.
#ifndef HANDHELD_NEW_ITEMS_H
#define HANDHELD_NEW_ITEMS_H

#include "src/types.h"

/** Link got |item|. Call site: AncillaAdd_ItemReceipt (misc.c). */
void GameHook_NewItemFills(uint8 item);

#endif  // HANDHELD_NEW_ITEMS_H
