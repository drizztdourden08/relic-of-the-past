/* @layer core-game-hooks @kind native */
/**
 * The gatekeeper's offer when he asks another price than the one his text names.
 *
 * His offer is a message of the base game, in the player's language, and it names the
 * cartridge's price. When this port asks more, the same message is served with only that
 * number changed: the line is copied with its dictionary words spelled out, the digits of the
 * named price are found, and the digits of the asked price take their place. A message the
 * number cannot be found in is served as it is.
 *
 * A digit is a single letter code in every set, and a Japanese set also spells it as a pair
 * of bytes naming the same glyph. The new digits are written as single codes, which every set
 * draws. A longer number can push its row past the edge of the text box, so that row is
 * fitted again afterwards.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"

uint32 Text_DecodeCmd(uint8 a, const uint8 *src);

enum {
  kDictionaryBase = 0x88,
  kWideLeadFirst = 0x88,
  kWideDigitLow = 0xa0,
  kDigitLetter = 0x34,
  kCommandIsLetter = 25,
  kCommandMask = 31,
  kLineMax = 1024,
  kMaxDigits = 5,
};

static uint8 g_line[kLineMax + 2];

static bool IsLetter(const uint8 *at) {
  if (at[0] >= kDictionaryBase && !GbaAlttpTextIsWideLead(at[0]))
    return false;
  return ((Text_DecodeCmd(at[0], at + 1) >> 1) & kCommandMask) == kCommandIsLetter;
}

/** Copies a dictionary word as letters. False when it does not fit or is not letters only. */
static bool CopyWord(uint8 index, int *length) {
  MemBlk word = FindIndexInMemblk(FindIndexInMemblk(g_zenv.dialogue_blk, 0), index);
  if (word.ptr == NULL || *length + word.size > kLineMax)
    return false;
  memcpy(g_line + *length, word.ptr, word.size);
  g_line[*length + word.size] = 0;
  size_t i = 0;
  while (i < word.size && IsLetter(g_line + *length + i))
    i += (size_t)GbaAlttpTextTokenSize(g_line + *length + i);
  if (i != word.size)
    return false;
  *length += (int)word.size;
  return true;
}

/** The message with every dictionary word spelled out, or 0 when that cannot be done. */
static int SpellOut(MemBlk text) {
  int length = 0;
  for (size_t i = 0; i < text.size;) {
    uint8 c = text.ptr[i];
    if (c >= kDictionaryBase && !GbaAlttpTextIsWideLead(c)) {
      if (!CopyWord(c - kDictionaryBase, &length))
        return 0;
      i++;
      continue;
    }
    size_t size = (size_t)GbaAlttpTextTokenSize(text.ptr + i);
    if (i + size > text.size || length + size > kLineMax)
      return 0;
    memcpy(g_line + length, text.ptr + i, size);
    length += (int)size;
    i += size;
  }
  return length;
}

/** The digit the token at |at| shows, or -1. */
static int DigitOf(const uint8 *at) {
  if (GbaAlttpTextIsWideLead(at[0]))
    return (at[0] == kWideLeadFirst && at[1] >= kWideDigitLow && at[1] < kWideDigitLow + 10) ? at[1] - kWideDigitLow : -1;
  return (at[0] >= kDigitLetter && at[0] < kDigitLetter + 10) ? at[0] - kDigitLetter : -1;
}

static int DigitsOf(int number, uint8 *digits) {
  int count = 0;
  for (int rest = number; count == 0 || rest != 0; rest /= 10)
    count++;
  if (count > kMaxDigits)
    return 0;
  for (int i = count - 1; i >= 0; i--, number /= 10)
    digits[i] = (uint8)(number % 10);
  return count;
}

/** Bytes the digits of |number| take at |at|, or 0 when the line reads something else there. */
static int NumberSpan(const uint8 *at, const uint8 *end, int number) {
  uint8 digits[kMaxDigits];
  int count = DigitsOf(number, digits);
  const uint8 *p = at;
  for (int i = 0; i < count; i++) {
    if (p >= end || DigitOf(p) != digits[i])
      return 0;
    p += GbaAlttpTextTokenSize(p);
  }
  if (count == 0 || (p < end && DigitOf(p) >= 0))
    return 0;
  return (int)(p - at);
}

static int WriteNumber(int at, int length, int span, int number) {
  uint8 digits[kMaxDigits];
  int count = DigitsOf(number, digits);
  if (count == 0 || length - span + count > kLineMax)
    return 0;
  memmove(g_line + at + count, g_line + at + span, (size_t)(length - at - span));
  for (int i = 0; i < count; i++)
    g_line[at + i] = (uint8)(kDigitLetter + digits[i]);
  return length - span + count;
}

void GbaAlttpServeGatekeeperOffer(MemBlk *text) {
  uint16 entry;
  int named, asked;
  if (!GbaAlttpGatekeeperOffer(&entry, &named, &asked) || dialogue_message_index != entry || named == asked)
    return;
  int length = SpellOut(*text);
  bool after_digit = false;
  for (int at = 0; at < length; at += GbaAlttpTextTokenSize(g_line + at)) {
    int span = after_digit ? 0 : NumberSpan(g_line + at, g_line + length, named);
    if (span != 0) {
      length = WriteNumber(at, length, span, asked);
      if (length != 0) {
        text->ptr = g_line;
        text->size = (size_t)GbaAlttpFitTextRow(g_line, length, kLineMax, at);
      }
      return;
    }
    after_digit = DigitOf(g_line + at) >= 0;
  }
}
