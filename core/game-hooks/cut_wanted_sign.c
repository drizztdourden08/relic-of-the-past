/* @layer core-game-hooks @kind native */
// The file name on the wanted signs of Kakariko (kCutContent_WantedSignName).
//
// The Japanese wanted sign names the criminal: its first line is the heading, the portrait and the
// player's name. The other cartridges dropped the name and only show the portrait.
//
// With the option on the name comes back, the same way in every language and with no text of its
// own: after the sign's last line the portrait is drawn again with the name beside it, as a caption.
// A sign of fewer than three lines gets the caption on its next line, a full one waits for a button
// and scrolls up one line first, as the game's own long texts do. The portrait is repeated only when the sign's own text draws it (the letter pair 0x4A 0x4B),
// so a set without that picture gets the name alone.
//
// Left alone: a Japanese set, whose sign already has the name, any set whose sign text holds the
// name command already, and a seed whose hints put another line on the sign (telepathic_hints.c). With the option off or Vanilla Safe on the loaded text is not touched.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kWantedSignMessage = 59,
  kJapaneseFlag = 4,
  kDictBase = 0x88,        // messaging.c kTextDictBase
  kCmd_Name = 3,           // messaging.c kTextCmd_*
  kCmd_Scroll = kCutTextCmd_Scroll,
  kCmd_Line1 = kCutTextCmd_Line1,
  kCmd_Line3 = 15,
  kCmd_IsLetter = 25,
  kPortraitLeft = 0x4a,
  kPortraitRight = 0x4b,
  kSpace = 0x59,
  kLastLine = 2,
  kTextBufferBytes = 0x7e0,
  kCaptionMaxBytes = 17,   // two commands, the portrait, a space and a name of at most twelve bytes
};

// The engine's command decoder (messaging.c, not in its header).
uint32 Text_DecodeCmd(uint8 a, const uint8 *src);

static uint8 CmdOf(uint32 packed) { return (packed >> 1) & 0x1f; }
static uint16 ParamOf(uint32 packed) { return (uint16)(packed >> 6); }
static int LengthOf(uint32 packed) { return 1 + (int)(packed & 1); }

// Whether the sign's stored text already asks for the name.
static bool SourceNamesThePlayer(void) {
  MemBlk dialogue = FindIndexInMemblk(g_zenv.dialogue_blk, 1);
  MemBlk line = FindIndexInMemblk(dialogue, kWantedSignMessage);
  for (size_t i = 0; i < line.size;) {
    uint8 c = line.ptr[i];
    if (c >= kDictBase) {
      i++;
      continue;
    }
    uint32 packed = Text_DecodeCmd(c, i + 1 < line.size ? &line.ptr[i + 1] : &line.ptr[i]);
    if (CmdOf(packed) == kCmd_Name) return true;
    i += (size_t)LengthOf(packed);
  }
  return false;
}

// What the loaded text between |buf| and |end| says about the caption: the line its last letter is
// on, and whether it draws the portrait.
static void Survey(const uint8 *buf, const uint8 *end, int *line, bool *portrait) {
  uint16 previous = 0;
  for (const uint8 *p = buf; p < end;) {
    uint32 packed = Text_DecodeCmd(p[0], p + 1);
    uint8 cmd = CmdOf(packed);
    uint16 letter = cmd == kCmd_IsLetter ? ParamOf(packed) : 0;
    if (cmd >= kCmd_Line1 && cmd <= kCmd_Line3) *line = cmd - kCmd_Line1;
    if (cmd == kCmd_Scroll) *line = kLastLine;
    if (previous == kPortraitLeft && letter == kPortraitRight) *portrait = true;
    previous = letter;
    p += LengthOf(packed);
  }
}

// End of the message load (cut_text_load.c): |end| is where the loaded text stops. Returns the new
// end, with the caption written when it applies.
uint8 *CutWantedSign_Caption(uint8 *end) {
  if ((enhanced_features4 & kCutContent_WantedSignName) == 0 || dialogue_message_index != kWantedSignMessage) return end;
  if ((g_zenv.dialogue_flags & kJapaneseFlag) != 0 || SourceNamesThePlayer()) return end;
  if (GameHook_TelepathicHint(kWantedSignMessage) != kWantedSignMessage) return end;
  const uint8 *buf = messaging_text_buffer;
  if (end - buf > kTextBufferBytes - kCaptionMaxBytes) return end;
  int line = 0;
  bool portrait = false;
  Survey(buf, end, &line, &portrait);
  if (line < kLastLine) {
    *end++ = CutText_CommandByte((uint8)(kCmd_Line1 + line + 1));
  } else {
    *end++ = CutText_CommandByte(kCutTextCmd_Waitkey);
    *end++ = CutText_CommandByte(kCmd_Scroll);
  }
  if (portrait) {
    *end++ = kPortraitLeft;
    *end++ = kPortraitRight;
    *end++ = kSpace;
  }
  return Text_WritePlayerName(end);
}
