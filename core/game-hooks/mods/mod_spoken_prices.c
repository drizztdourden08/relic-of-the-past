/* @layer core-game-hooks @kind native */
// The prices that people of the game only speak, when a mod changes them.
//
// King Zora, the bottle merchant and the clerk of the bomb shop have no sign: they name the price in a line.
// The line is in the text buffer with every letter decoded, so its digits are the same in all languages but
// Japanese, whose letters take two bytes. The
// number the game or the seed would take is looked up there and the one of the mod is put in its place. A
// line without that number stays as it is, and so does the clerk's while a seed fills the shops.
#include "../game_hooks_internal.h"
#include "../seller_prices.h"
#include "mod_hooks.h"
#include "mod_spoken_prices.h"

enum { kTen = 10,
       kZeroLetter = 0x34,
       kLead = 0x88,
       kZeroPicture = 0xa0,
       kJapaneseFlag = 4,
       kBombClerk = 0xb5 << 8,
       kMostNumbers = 2,
       kMostBytes = 10 };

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

// A digit takes one letter of the buffer, and two in Japanese, where every letter is a lead and a picture.
static int DigitBytes(void) { return (g_zenv.dialogue_flags & kJapaneseFlag) ? 2 : 1; }

static bool IsDigit(const uint8 *at) {
  if (DigitBytes() == 1) return at[0] >= kZeroLetter && at[0] < kZeroLetter + kTen;
  return at[0] == kLead && at[1] >= kZeroPicture && at[1] < kZeroPicture + kTen;
}

static int PutDigit(int digit, uint8 *out) {
  if (DigitBytes() == 1) {
    out[0] = (uint8)(kZeroLetter + digit);
    return 1;
  }
  out[0] = kLead;
  out[1] = (uint8)(kZeroPicture + digit);
  return 2;
}

// Writes |number| as the buffer holds it. Returns how many bytes that took.
static int PutNumber(int number, uint8 *out) {
  int unit = 1, size = 0;
  while (number / unit >= kTen) unit *= kTen;
  for (; unit > 0; unit /= kTen) size += PutDigit(number / unit % kTen, out + size);
  return size;
}

// The next place from |at| on where |number| stands alone, or NULL.
static uint8 *Find(uint8 *at, const uint8 *end, const uint8 *number, int size) {
  int digit = DigitBytes();
  for (; at + size <= end; at++) {
    if (memcmp(at, number, (size_t)size) != 0) continue;
    bool follows = at - digit >= messaging_text_buffer && IsDigit(at - digit);
    bool goes_on = at + size + digit <= end && IsDigit(at + size);
    if (!follows && !goes_on) return at;
  }
  return NULL;
}

static uint8 *Speak(const SpokenPrice *spoken, uint8 *end) {
  int price = spoken->seller ? GameHook_SeedSellerPrice(spoken->about[0], spoken->price) : spoken->price;
  int now[kMostNumbers];
  for (int i = 0; i < kMostNumbers; i++)
    now[i] = !spoken->seller ? Mods_GoodPrice(spoken->about[i], price) : i > 0 ? now[0]
                                                                               : Mods_NamePrice(spoken->about[0], (uint16)price);
  uint8 before[kMostBytes], after[kMostBytes];
  int length = PutNumber(price, before), which = 0;
  uint8 *at = messaging_text_buffer;
  while ((at = Find(at, end, before, length)) != NULL) {
    int count = PutNumber(now[which], after);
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
