/* @layer core-game-hooks @kind native */
// The potions of the witch's hut when a mod changes their price.
//
// The game draws each price as a part of the picture of its cauldron and has the number three times in the
// code of each. So a changed cauldron is run here as a whole, the way the game runs it (sprite_main.c
// Sprite_GreenCauldron and its two neighbors): the number on the sign is the number that is paid. A cauldron
// a seed filled is drawn and sold by shop_overrides.c and never comes here.
#include "../game_hooks_internal.h"
#include "../shop_draw.h"
#include "mod_cauldrons.h"
#include "mod_hooks.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

enum { kFirstCauldron = 2,
       kCauldrons = 3,
       kMostParts = 1 + kShopMostDigits,
       kSignRow = 18,
       kSignMiddle = 9,
       kDigitWidth = 8,
       kSignFlags = 0x0a00,
       kLarge = 2,
       kAsked = 0x100,
       kPourSound = 0x1d,
       kLine_NoBottle = 0x4f,
       kLine_BottlesFull = 0x50,
       kLine_TooPoor = 0x17c,
       kBuyPause = 64 };

typedef struct Cauldron {
  uint8 price, item;
  uint16 picture;
} Cauldron;

static const Cauldron kPots[kCauldrons] = {{60, 0x2f, 0x08c0}, {160, 0x30, 0x04c0}, {120, 0x2e, 0x02c0}};

static void Draw(int k, const Cauldron *pot, int price) {
  DrawMultipleData parts[kMostParts] = {{0, 0, pot->picture, kLarge}};
  uint8 digits[kShopMostDigits];
  int count = ShopPriceDigits((uint16)price, digits);
  int left = kSignMiddle - count * kDigitWidth / 2 - (count > 1);
  for (int i = 0; i < count; i++)
    parts[i + 1] = (DrawMultipleData){(int8)(left + i * kDigitWidth), kSignRow, (uint16)(kSignFlags | digits[i]), 0};
  Sprite_DrawMultiplePlayerDeferred(k, parts, count + 1, NULL);
}

static void Refuse(int k, uint16 line) {
  Sprite_ShowMessageUnconditional(line);
  PotionCauldron_GoBeep(k);
}

static void Sell(int k, const Cauldron *pot, int price) {
  bool too_poor = link_rupees_goal < price;
  if (too_poor || Sprite_Find_EmptyBottle() < 0) {
    Refuse(k, too_poor ? kLine_TooPoor : kLine_BottlesFull);
    return;
  }
  SpriteSfx_QueueSfx3WithPan(k, kPourSound);
  sprite_delay_main[k] = kBuyPause;
  link_rupees_goal -= price;
  item_receipt_method = 0;
  Link_ReceiveItem(pot->item, 0);
}

bool GameHook_RunModCauldron(int k) {
  unsigned which = (unsigned)(sprite_subtype2[k] - kFirstCauldron);
  if (which >= kCauldrons) return false;
  const Cauldron *pot = &kPots[which];
  int price = Mods_ShopPrice(k, pot->price);
  if (price == pot->price) return false;
  Draw(k, pot, price);
  if (Sprite_ReturnIfInactive(k)) return true;
  Sprite_BehaveAsBarrier(k);
  if (sprite_delay_main[k]) return true;
  if (!PotionCauldron_CheckBottles()) {
    if (Sprite_ShowMessageOnContact(k, kLine_NoBottle) & kAsked) PotionCauldron_GoBeep(k);
    return true;
  }
  if (Sprite_CheckDamageToLink_same_layer(k) && (filtered_joypad_L & 0x80)) Sell(k, pot, price);
  return true;
}
