/* @layer core-game-hooks @kind native */
// The seller of the bee and fairy shop, as on the cartridge: a bee, a fairy, and between them his own
// Golden Bee. He only shows that one until he has seen that Link has a Golden Bee too. From the next
// visit on he sells it.
//
// His lines are in English on the cartridge. The language bake holds this project's own ones at a fixed
// place of its list (packages/asset-extraction/src/text/data/bee-shop-lines).
#include "bee_shop.h"
#include "bee_shop_shelves.h"

#include <string.h>

#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"
#include "save_bytes.h"
#include "src/hud.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kOwnLines = kReceiptMsgBase + 90,
  kSeller = 0xbb,
  kSeenBit = 0x40,
  kState_Silent = 0,
  kText_NoBottle = 0x16d,
  kText_NoRupees = 0x17c,
  kCarrier = 29,           // held up like the basket of the riddles
  kTileBytes = 32,
  kTileWords = 16,
  kTileRow = 16,
  kTileBits = 0x1ff,
  kSpritePage = 0x4000,
  kPictureTiles = 4,
  kSpriteSlots = 16,
};

// A byte of the seller's sprite that his own routine leaves alone.
#define saw_on_this_visit(k) sprite_A[k]

static uint16 Line(uint16 text) {
  if (text < kText_Pride)
    return text;
  uint16 own = kOwnLines + text - kText_Pride;
  MemBlk dialogue = FindIndexInMemblk(g_zenv.dialogue_blk, 1);
  return FindIndexInMemblk(dialogue, own).size != 0 ? own : GbaAlttpCartridgeLine(text);
}

static bool InShop(void) {
  return player_is_indoors && dungeon_room_index == kBeeShop_Room && BeeShop_IsOpen();
}

static bool SellerHasSeen(void) {
  return (g_ram[SRM_RIDDLE_BASKET] & kSeenBit) != 0;
}

static bool HasGoldenBee(void) {
  for (int i = 0; i < 4; i++)
    if (link_bottle_info[i] == kHoldsGoldenBee)
      return true;
  return false;
}

bool GameHook_StockBeeShop(int k) {
  if (!InShop())
    return false;
  ShopKeeper_SpawnShopItem(k, 0, kShelf_Bee);
  ShopKeeper_SpawnShopItem(k, 1, SellerHasSeen() ? kShelf_GoldenBee : kShelf_Shown);
  ShopKeeper_SpawnShopItem(k, 2, kShelf_Fairy);
  return true;
}

uint16 GameHook_ClerkLine(int k, uint16 message) {
  if (!InShop())
    return message;
  if (HasGoldenBee() && !SellerHasSeen()) {
    g_ram[SRM_RIDDLE_BASKET] |= kSeenBit;
    saw_on_this_visit(k) = 1;
    sprite_ai_state[k] = kState_Silent;  // so he speaks up by himself, as at the first step inside
  }
  return saw_on_this_visit(k) ? Line(kText_SameBee) : message;
}

static void Refuse(int k, uint16 text) {
  Sprite_ShowMessageUnconditional(Line(text));
  ShopItem_PlayBeep(k);
}

// What lay on the shelf is held up over Link's head: its own picture, read back from sprite memory.
static void HoldUp(const DrawMultipleData *goods) {
  static uint8 picture[kPictureTiles * kTileBytes];
  memset(picture, 0, sizeof(picture));
  for (int i = 0; i < kPictureTiles; i++) {
    int tile = (goods->char_flags & kTileBits) + (i & 1) + (i >> 1) * kTileRow;
    if (goods->ext != 0 || i == 0)
      memcpy(picture + i * kTileBytes, &g_zenv.vram[kSpritePage + tile * kTileWords], kTileBytes);
  }
  GbaAlttpHoldUpPicture(kCarrier, (MemBlk){picture, sizeof(picture)});
}

static void Sell(int k, const Shelf *shelf) {
  int bottle = Sprite_Find_EmptyBottle();
  if (bottle < 0 || !ShopItem_HandleCost(shelf->price)) {
    Refuse(k, bottle < 0 ? kText_NoBottle : kText_NoRupees);
    return;
  }
  sprite_state[k] = 0;
  link_bottle_info[bottle] = shelf->contents;
  HoldUp(&shelf->parts[kGoodsPart]);
  Sprite_ShowMessageUnconditional(Line(shelf->sold));
  ShopKeeper_RapidTerminateReceiveItem();
  Hud_RefreshIcon();
}

static bool SellerJustSaw(void) {
  for (int k = 0; k < kSpriteSlots; k++)
    if (sprite_state[k] != 0 && sprite_type[k] == kSeller && sprite_subtype2[k] == 0)
      return saw_on_this_visit(k) != 0;
  return false;
}

static void DrawShelf(int k, const Shelf *shelf) {
  bool has_price = shelf->subtype != kShelf_Shown;
  Sprite_DrawMultiplePlayerDeferred(k, has_price ? Mods_ShelfParts(k, shelf->price, shelf->parts) : shelf->parts, kShelfParts, NULL);
}

static void RunShelf(int k, const Shelf *shelf) {
  DrawShelf(k, shelf);
  if (Sprite_ReturnIfInactive(k))
    return;
  Sprite_BehaveAsBarrier(k);
  if (!ShopItem_CheckForAPress(k))
    return;
  if (shelf->subtype == kShelf_Shown)
    Refuse(k, SellerJustSaw() ? kText_SameBee : kText_Pride);
  else
    Sell(k, shelf);
}

bool GameHook_RunBeeShelf(int k) {
  if (!InShop())
    return false;
  for (int i = 0; i < countof(kShelves); i++) {
    if (kShelves[i].subtype == sprite_subtype2[k]) {
      RunShelf(k, &kShelves[i]);
      return true;
    }
  }
  return false;
}
