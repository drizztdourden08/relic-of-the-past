/* @layer core-game-hooks @kind native */
// The prices of the shops, as the rules of a mod want them (mod_shop.c). A shelf shows the price it asks.
#ifndef GAME_HOOKS_MODS_MOD_SHOP_H
#define GAME_HOOKS_MODS_MOD_SHOP_H

#include "src/sprite.h"

enum { kShelfParts = 5 };

// sprite_main.c ShopItem_HandleCost: what the shop behind the sprite that runs asks for its good.
int GameHook_ShopCost(int price);

// sprite_main.c SpriteDraw_ShopItem: the five parts of the picture on shelf |k|, with the digits of the
// price the shelf asks now. The game's own parts when nobody changes it.
const DrawMultipleData *GameHook_ShelfParts(int k, const DrawMultipleData *parts);

// The same for a shelf outside the game's own list, which asks |price| by itself: the shields the added
// palace brings back (gba_shield_shop.c). The three digits come first in |parts|.
const DrawMultipleData *Mods_ShelfParts(int k, int price, const DrawMultipleData *parts);

#endif  // GAME_HOOKS_MODS_MOD_SHOP_H
