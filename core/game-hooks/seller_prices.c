/* @layer core-game-hooks @kind native */
// The price King Zora and the bottle merchant ask, from the seed (kSeedTables_Gate).
//
// The vendored code compares and subtracts the same number, so both places ask this file and always
// agree. The prices are session state the host arms again from the seed; no save byte carries them.
#include "game_hooks_internal.h"
#include "seller_prices.h"
#include "minigames/seed_tables.h"
#include "mods/mod_hooks.h"

enum {
  kSellers = 2,
  kMostRupees = 999,
};

// The price plus one, so zero is an empty entry and a free item is still an entry.
static uint16 g_price_plus_one[kSellers];

// A price below zero leaves that seller at the original price.
EMSCRIPTEN_KEEPALIVE
void WasmSetSellerPrices(int king_zora, int bottle_merchant) {
  const int price[kSellers] = {king_zora, bottle_merchant};
  for (int i = 0; i < kSellers; i++)
    g_price_plus_one[i] = price[i] >= 0 && price[i] <= kMostRupees ? price[i] + 1 : 0;
}

uint16 GameHook_SeedSellerPrice(int seller, uint16 vendored) {
  if (!(enhanced_features4 & kSeedTables_Gate) || g_price_plus_one[seller] == 0) return vendored;
  return g_price_plus_one[seller] - 1;
}

uint16 GameHook_SellerPrice(int seller, uint16 vendored) {
  return Mods_Price(seller, GameHook_SeedSellerPrice(seller, vendored));
}
