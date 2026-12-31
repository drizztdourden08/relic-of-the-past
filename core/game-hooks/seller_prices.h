/* @layer core-game-hooks @kind native */
// What the two sellers without a shop shelf ask for (seller_prices.c).
#ifndef SELLER_PRICES_H
#define SELLER_PRICES_H

#include "src/types.h"

enum {
  kSeller_KingZora = 0,
  kSeller_BottleMerchant = 1,
};

// The seed's price of |seller|, or |vendored| when the seed sets none.
uint16 GameHook_SeedSellerPrice(int seller, uint16 vendored);

// What |seller| takes in the end: the price above, after the mods had their say.
uint16 GameHook_SellerPrice(int seller, uint16 vendored);

#endif  // SELLER_PRICES_H
