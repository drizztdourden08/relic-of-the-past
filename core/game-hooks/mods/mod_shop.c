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

enum { kParts = 5,
       kGoods = 7,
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

static int KeepTheGood(const DrawMultipleData *parts, DrawMultipleData *out) {
  int count = 0;
  for (int i = 0; i < kParts; i++)
    if (parts[i].y != kDigitRow) out[count++] = parts[i];
  return count;
}

const DrawMultipleData *GameHook_ShelfParts(int k, const DrawMultipleData *parts) {
  static DrawMultipleData changed[kParts];
  g_shelf.shown = false;
  unsigned good = (unsigned)(sprite_subtype2[k] - kFirstGood);
  if (good >= kGoods || !Mods_Wants(kModHook_Shop)) return parts;
  int price = Mods_ShopPrice(k, kGoodPrices[good]);
  if (price == kGoodPrices[good]) return parts;
  uint8 digits[kShopMostDigits];
  int count = ShopPriceDigits((uint16)price, digits), used = KeepTheGood(parts, changed);
  if (count == 0 || count > kDigits || used + count > kParts) return parts;
  g_shelf.shown = true;
  g_shelf.shelf = (uint8)k;
  g_shelf.price = (uint16)price;
  int left = kDigitWidth - count * kDigitWidth / 2;
  for (int i = 0; i < count; i++)
    changed[used++] = (DrawMultipleData){(int8)(left + i * kDigitWidth), kDigitRow, (uint16)(kDigitFlags | digits[i]), 0};
  while (used < kParts) {
    changed[used] = changed[used - 1];
    used++;
  }
  return changed;
}
