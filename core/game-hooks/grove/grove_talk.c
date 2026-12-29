/* @layer core-game-hooks @kind native */
// What the two hosts say. Their lines are baked behind the others of this project (game_hooks.h,
// kReceiptMsgBase); a language blob without them keeps the clearing as it was (Grove_HasLines).
#include "grove_internal.h"

enum {
  kLineBase = kReceiptMsgBase + 19,
  kDigitZero = 0x34,     // the letter of a 0 in the loaded text (messaging.c, Text_LoadCharacterBuffer)
  kCmd_IsLetter = 25,
};

uint32 Text_DecodeCmd(uint8 a, const uint8 *src);  // messaging.c

bool Grove_HasLines(void) { return DialogueLineExists(kLineBase + kGroveLine_Count - 1); }

void Grove_Say(int line) { Sprite_ShowMessageUnconditional((uint16)(kLineBase + line)); }

// The number of a line: three digits, Rupees everywhere.
static void SetNumber(int number) {
  dialogue_number[0] = (uint8)(number % 10 | (number / 10 % 10) << 4);
  dialogue_number[1] = (uint8)(number / 100 % 10);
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

// Takes the zeros in front of every number out of the loaded text that ends at |end|. Returns its new end.
uint8 *Grove_LoadedText(uint8 *end) {
  int line = dialogue_message_index - kLineBase;
  if (g_ram[kRam_GroveGames] == 0 || line < 0 || line >= kGroveLine_Count) return end;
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
