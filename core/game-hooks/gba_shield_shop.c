/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "mods/mod_shop.h"

#include "src/features.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

/**
 * The mirror shield a shield eater of the second cartridge's dungeon kept.
 *
 * The cartridge remembers it in a save byte of its own ($7EF40D): set when an eater takes a
 * shield of the highest level (0x08113EE2), cleared when that shield is picked up again
 * (0x080CF480) or bought back (0x0810EB1C). While it is set, its shield shop fills its
 * shelves another way (0x0810F120): the small shield, the fire shield at a lower price (shelf
 * item 15, 0x0810F3C8) and the mirror shield itself (shelf item 14, 0x0810EA28).
 *
 * Here the byte is one bit of the dungeon's per-file word, which reads clear without the
 * extra dungeon, so the shop is then the base game's. It also stays the base game's while the
 * randomizer owns the shelves.
 *
 * Shelves, prices, shield levels, items, messages and drawn parts come from the cartridge.
 */
enum {
  kShopRoomByte = 0,
  kShopStock = 1,
  kShopStockPlaces = 3,
  kShopSales = 4,
  kSaleCount = 2,
  kSaleSubtype = 0,
  kSalePrice = 1,
  kSaleHighestShield = 2,
  kSaleItem = 3,
  kSaleRefuseText = 4,
  kSaleShortText = 6,
  kSaleReceiptText = 8,
  kSaleParts = 10,
  kSalePartCount = 5,
  kSaleArtPart = 3,
  kSalePartSize = 5,
  kSaleBytes = kSaleParts + kSalePartCount * kSalePartSize,
  kShopBytes = kShopSales + kSaleCount * kSaleBytes,
  kMirrorSale = 0,
  kMirrorShieldLevel = 3,
  kFirstBankRoom = 0x200,
};

static const uint8 *ShieldShop(void) {
  MemBlk asset = GbaAlttpAsset(kGbaAssetShieldShop);
  return asset.size >= kShopBytes ? asset.ptr : NULL;
}

static uint16 SaleWord(const uint8 *sale, int at) {
  return (uint16)(sale[at] | sale[at + 1] << 8);
}

static uint16 SaleText(const uint8 *sale, int at) {
  return GbaAlttpCartridgeLine(SaleWord(sale, at));
}

void GbaAlttpShieldTaken(uint8 level) {
  if (level == kMirrorShieldLevel)
    GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagMirrorShieldEaten, true);
}

void GbaAlttp_ShieldReturned(uint8 level) {
  if (level == kMirrorShieldLevel)
    GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagMirrorShieldEaten, false);
}

bool GbaAlttp_StockShop(int k) {
  const uint8 *shop = ShieldShop();
  if (shop == NULL || !GbaAlttp_PalaceFileFlag(kGbaPalaceFlagMirrorShieldEaten))
    return false;
  if (BYTE(dungeon_room_index) != shop[kShopRoomByte] || (enhanced_features3 & kFeatures3_ShopOverrides))
    return false;
  for (int place = 0; place < kShopStockPlaces; place++)
    ShopKeeper_SpawnShopItem(k, place, shop[kShopStock + place]);
  return true;
}

static void Sale_Draw(int k, const uint8 *sale, bool is_mirror) {
  DrawMultipleData record[kSalePartCount], parts[kSalePartCount];
  for (int i = 0; i < kSalePartCount; i++) {
    const uint8 *part = sale + kSaleParts + i * kSalePartSize;
    record[i].x = (int8)part[0];
    record[i].y = (int8)part[1];
    record[i].char_flags = (uint16)(part[2] | part[3] << 8);
    record[i].ext = part[4];
  }
  memcpy(parts, Mods_ShelfParts(k, sale[kSalePrice], record), sizeof(parts));
  if (!is_mirror) {
    Sprite_DrawMultiplePlayerDeferred(k, parts, kSalePartCount, NULL);
    return;
  }
  parts[kSaleArtPart] = parts[kSalePartCount - 1];
  GbaAlttpDrawMirrorShelf(k, sale[kSaleItem], parts, kSalePartCount - 1);
}

// The engine's own shield shelf with the cartridge's numbers. The receipt is not the engine's
// routine, whose message list ends at the last base game shelf item.
static void Sale_Run(int k, const uint8 *sale, bool is_mirror) {
  Sale_Draw(k, sale, is_mirror);
  if (Sprite_ReturnIfInactive(k))
    return;
  Sprite_BehaveAsBarrier(k);
  ShopItem_MakeShieldsDeflect(k);
  if (ShopItem_CheckForAPress(k)) {
    bool refused = link_shield_type > sale[kSaleHighestShield];
    if (refused || !ShopItem_HandleCost(sale[kSalePrice])) {
      Sprite_ShowMessageUnconditional(SaleText(sale, refused ? kSaleRefuseText : kSaleShortText));
      ShopItem_PlayBeep(k);
      return;
    }
    sprite_state[k] = 0;
    if (is_mirror)
      GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagMirrorShieldEaten, false);
    item_receipt_method = 0;
    Link_ReceiveItem(sale[kSaleItem], 0);
    Sprite_ShowMessageUnconditional(SaleText(sale, kSaleReceiptText));
    ShopKeeper_RapidTerminateReceiveItem();
  }
  sprite_flags4[k] = 0x1c;
}

bool GbaAlttp_RunShopItem(int k) {
  const uint8 *shop = ShieldShop();
  if (shop == NULL || !GbaAlttp_IsBankRoom(kFirstBankRoom))
    return false;
  for (int i = 0; i < kSaleCount; i++) {
    const uint8 *sale = shop + kShopSales + i * kSaleBytes;
    if (sale[kSaleSubtype] == sprite_subtype2[k]) {
      Sale_Run(k, sale, i == kMirrorSale);
      return true;
    }
  }
  return false;
}
