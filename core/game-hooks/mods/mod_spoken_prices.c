/* @layer core-game-hooks @kind native */
// The prices that people of the game only speak, when a mod changes them.
//
// King Zora, the bottle merchant and the clerk of the bomb shop have no sign: they name the price in a line.
// The line is in the text buffer with every letter decoded, so its digits are the same in all languages. The
// number the game or the seed would take is looked up there and the one of the mod is put in its place. A
// line without that number stays as it is, and so does the clerk's while a seed fills the shops.
#include "../game_hooks_internal.h"
#include "../seller_prices.h"
#include "mod_hooks.h"
#include "mod_spoken_prices.h"

enum { kZeroLetter = 0x34,
       kNineLetter = 0x3d,
       kBombClerk = 0xb5 << 8,
       kMostNumbers = 2,
       kMostDigits = 5 };

// One line, and what its prices belong to in the order they are named: a seller (seller_prices.h) or a good,
// the type of its sprite times 256 plus its number. A price named more often than that is the last one again.
typedef struct SpokenPrice {
  uint16 line;
  bool seller;
  uint16 price, about[kMostNumbers];
} SpokenPrice;

static const SpokenPrice kSpoken[] = {
  {0xd1, true, 100, {kSeller_BottleMerchant, kSeller_BottleMerchant}},
  {0x143, true, 500, {kSeller_KingZora, kSeller_KingZora}},
  {0x117, false, 100, {kBombClerk | 1, kBombClerk | 1}},
  {0x118, false, 100, {kBombClerk | 1, kBombClerk | 2}},
};

static bool IsDigit(uint8 letter) { return letter >= kZeroLetter && letter <= kNineLetter; }

static int DigitsOf(int number, uint8 *out) {
  uint8 turned[kMostDigits];
  int count = 0;
  do turned[count++] = (uint8)(kZeroLetter + number % 10);
  while ((number /= 10) != 0 && count < kMostDigits);
  for (int i = 0; i < count; i++) out[i] = turned[count - 1 - i];
  return count;
}

// The next place from |at| on where |number| stands alone, or NULL.
static uint8 *Find(uint8 *at, const uint8 *end, const uint8 *number, int count) {
  for (; at + count <= end; at++) {
    bool alone = (at == messaging_text_buffer || !IsDigit(at[-1])) && (at + count == end || !IsDigit(at[count]));
    if (alone && memcmp(at, number, (size_t)count) == 0) return at;
  }
  return NULL;
}

static uint8 *Speak(const SpokenPrice *spoken, uint8 *end) {
  int price = spoken->seller ? GameHook_SeedSellerPrice(spoken->about[0], spoken->price) : spoken->price;
  int now[kMostNumbers];
  for (int i = 0; i < kMostNumbers; i++)
    now[i] = !spoken->seller ? Mods_GoodPrice(spoken->about[i], price) : i > 0 ? now[0]
                                                                               : Mods_NamePrice(spoken->about[0], (uint16)price);
  uint8 before[kMostDigits], after[kMostDigits];
  int length = DigitsOf(price, before), which = 0;
  uint8 *at = messaging_text_buffer;
  while ((at = Find(at, end, before, length)) != NULL) {
    int count = DigitsOf(now[which], after);
    memmove(at + count, at + length, (size_t)(end - at - length));
    memcpy(at, after, (size_t)count);
    end += count - length;
    at += count;
    if (which < kMostNumbers - 1) which++;
  }
  return end;
}

static bool MayChange(const SpokenPrice *spoken) {
  if (spoken->seller) return Mods_Wants(kModHook_Price);
  return Mods_Wants(kModHook_Shop) && (enhanced_features3 & kFeatures3_ShopOverrides) == 0;
}

uint8 *Mods_SpeakPrices(uint8 *end) {
  for (int i = 0; i < countof(kSpoken); i++)
    if (kSpoken[i].line == dialogue_message_index && MayChange(&kSpoken[i])) return Speak(&kSpoken[i], end);
  return end;
}
