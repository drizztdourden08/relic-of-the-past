/* @layer core-game-hooks @kind native */
// What a shop asks when a mod has a say (mod_shop.h).
//
// The game draws the price as a part of the picture of the good, so a changed price needs the digits
// drawn anew. A shelf is drawn first and sold after that in the same routine: the price of the picture is
// the price that is paid. A shelf that a seed filled is drawn and sold by shop_overrides.c and never comes
// here, so the seed keeps the last word.
#include "../game_hooks_internal.h"
#include "../shop_draw.h"
#include "mod_hooks.h"
#include "mod_shop.h"

enum { kGoods = 7,
       kFirstGood = 7,
       kDigits = 3,
       kDigitRow = 16,
       kDigitWidth = 8,
       kDigitFlags = 0x0200 };

static const uint16 kGoodPrices[kGoods] = {150, 50, 500, 10, 30, 50, 10};

static struct {
  bool shown;
  uint8 shelf;
  uint16 price;
} g_shelf;

int GameHook_ShopCost(int price) {
  if (g_shelf.shown && g_shelf.shelf == cur_object_index) {
    g_shelf.shown = false;
    return g_shelf.price;
  }
  return Mods_ShopPrice(cur_object_index, price);
}

// The first three parts of a shelf are its digits, a shorter price repeats its first one. The good and its
// shadow follow.
static bool PutDigits(int price, DrawMultipleData *out) {
  uint8 tiles[kShopMostDigits];
  int count = ShopPriceDigits((uint16)price, tiles);
  if (count == 0 || count > kDigits) return false;
  int left = kDigitWidth - count * kDigitWidth / 2, spare = kDigits - count;
  for (int i = 0; i < kDigits; i++) {
    int digit = i < spare ? 0 : i - spare;
    out[i] = (DrawMultipleData){(int8)(left + digit * kDigitWidth), kDigitRow, (uint16)(kDigitFlags | tiles[digit]), 0};
  }
  return true;
}

const DrawMultipleData *Mods_ShelfParts(int k, int price, const DrawMultipleData *parts) {
  static DrawMultipleData changed[kShelfParts];
  g_shelf.shown = false;
  int asked = Mods_ShopPrice(k, price);
  if (asked == price || !PutDigits(asked, changed)) return parts;
  for (int i = kDigits; i < kShelfParts; i++) changed[i] = parts[i];
  g_shelf.shown = true;
  g_shelf.shelf = (uint8)k;
  g_shelf.price = (uint16)asked;
  return changed;
}

const DrawMultipleData *GameHook_ShelfParts(int k, const DrawMultipleData *parts) {
  unsigned good = (unsigned)(sprite_subtype2[k] - kFirstGood);
  return good < kGoods ? Mods_ShelfParts(k, kGoodPrices[good], parts) : parts;
}
