/* @layer core-game-hooks @kind native */
// What the two hosts say. Their lines are baked behind the others of this project (game_hooks.h,
// kReceiptMsgBase); a language blob without them keeps the clearing as it was (Grove_HasLines).
#include "grove_internal.h"

enum {
  kLineBase = kReceiptMsgBase + 19,
  kDigitZero = 0x34,     // the letter of a 0 in the loaded text (messaging.c, Text_LoadCharacterBuffer)
  kLineDigits = 3,       // what a baked line has room for
  kCmd_IsLetter = 25,
};

uint32 Text_DecodeCmd(uint8 a, const uint8 *src);  // messaging.c

bool Grove_HasLines(void) { return DialogueLineExists(kLineBase + kGroveLine_Count - 1); }

void Grove_Say(int line) { Sprite_ShowMessageUnconditional((uint16)(kLineBase + line)); }

// The number of a line, Rupees everywhere. A line shows the last three digits itself; the fourth is kept
// beside them and goes into the loaded text (Grove_LoadedText).
static void SetNumber(int number) {
  if (number > kGrove_MostRupees) number = kGrove_MostRupees;
  dialogue_number[0] = (uint8)(number % 10 | (number / 10 % 10) << 4);
  dialogue_number[1] = (uint8)(number / 100 % 10 | (number / 1000) << 4);
}

// The two digits of a record, which a line can carry beside the other number.
void Grove_SetRecord(int rounds) { dialogue_number[3] = (uint8)(rounds % 10 | (rounds / 10 % 10) << 4); }

void Grove_SayNumber(int line, int number) {
  SetNumber(number);
  Grove_Say(line);
}

// True when Link faces host |k| and asks him, with |line| shown.
bool Grove_Asked(int k, int line) {
  return (Sprite_ShowSolicitedMessage(k, (uint16)(kLineBase + line)) & 0x100) != 0;
}

bool Grove_AskedNumber(int k, int line, int number) {
  SetNumber(number);
  return Grove_Asked(k, line);
}

void Grove_Refuse(int game, int line) {
  int own = GameHook_MinigameRefusal(game, -1);
  if (own < 0) Grove_SayNumber(line, kGrove_Price);
  else Sprite_ShowMessageUnconditional((uint16)own);
}

bool Grove_Choice(int option) { return choice_in_multiselect_box == option; }

static bool IsLetter(const uint8 *p) { return ((Text_DecodeCmd(p[0], p + 1) >> 1) & 0x1f) == kCmd_IsLetter; }

static bool IsDigit(const uint8 *p, const uint8 *end) {
  return p < end && p[0] >= kDigitZero && p[0] < kDigitZero + 10 && IsLetter(p);
}

static bool HasNumber(int line) {
  return line == kGroveLine_BallOffer || line == kGroveLine_BallAgain || line == kGroveLine_NoRupees
      || line == kGroveLine_BallWon || line == kGroveLine_BallOn || line == kGroveLine_PotsWon;
}

static int DigitsAt(const uint8 *p, const uint8 *end) {
  int count = 0;
  while (IsDigit(p + count, end)) count++;
  return count;
}

// Puts the thousands of the number just set in front of its three digits. Returns the text's new end.
static uint8 *WithThousands(uint8 *end) {
  uint8 thousands = dialogue_number[1] >> 4;
  if (thousands == 0) return end;
  for (uint8 *p = messaging_text_buffer; p < end; p += 1 + (Text_DecodeCmd(p[0], p + 1) & 1)) {
    int digits = DigitsAt(p, end);
    if (digits == kLineDigits) {
      memmove(p + 1, p, (size_t)(end - p));
      p[0] = kDigitZero + thousands;
      return end + 1;
    }
    if (digits > 1) p += digits - 1;
  }
  return end;
}

// Writes the numbers of a line out in the loaded text that ends at |end|: a fourth digit in front, or
// no zeros in front. Returns the text's new end.
uint8 *Grove_LoadedText(uint8 *end) {
  int line = dialogue_message_index - kLineBase;
  if (g_ram[kRam_GroveGames] == 0 || line < 0 || line >= kGroveLine_Count) return end;
  if (HasNumber(line)) end = WithThousands(end);
  bool in_number = false;
  for (uint8 *p = messaging_text_buffer; p < end;) {
    if (!in_number && p[0] == kDigitZero && IsDigit(p, end) && IsDigit(p + 1, end)) {
      memmove(p, p + 1, (size_t)(end - p - 1));
      end--;
      continue;
    }
    in_number = IsDigit(p, end);
    p += 1 + (Text_DecodeCmd(p[0], p + 1) & 1);
  }
  return end;
}
