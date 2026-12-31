/* @layer core-game-hooks @kind native */
// The maidens speak page by page: the box empties and the next part starts on its first line.
//
// The handheld writes a page as blanks. After the wait for a button it sets the quick speed, writes
// each of the three lines full of blanks, and goes back to the speed of the message (messages 0x132
// to 0x138 and 0x13c, read from its table at 0x08180d08). The original writes the text of the Triforce
// the same way. Here the same commands take the place of the scrolls after each wait, in whatever
// language is loaded, so the text box and every copy of it read a message as any other.
#include "text.h"

#include "cut_content.h"
#include "game_hooks_internal.h"
#include "handheld.h"

enum {
  kFirstMaiden = 0x132,
  kLastMaiden = 0x138,
  kLastWords = 0x13c,
  kLines = 3,
  kLineWidth = 168,
  kBufferBytes = 0xd00,  // up to the next used byte of WRAM behind the buffer
  kJapaneseFlag = 4,
  kEuEncodingFlag = 1,
  kUsSpeedByte = 0x7a,
  kEuCommandByte = 0x87,
  kEuSpeed = 0x30,
  kQuick = 1,
  kBlank = 0x59,
  kBlankWidth = 4,
  kWideBlankWidth = 11,
  kCmd_Scroll = kCutTextCmd_Scroll,
  kCmd_Line1 = kCutTextCmd_Line1,
  kCmd_Speed = 19,
  kCmd_Waitkey = kCutTextCmd_Waitkey,
};

typedef struct Pages {
  uint8 *out, *limit;
  uint8 speed;
  int line;  // the next line of a page, kLines when no page is open
} Pages;

// The engine's command decoder (messaging.c, not in its header).
uint32 Text_DecodeCmd(uint8 a, const uint8 *src);

static bool IsPaged(uint16 message) {
  return (message >= kFirstMaiden && message <= kLastMaiden) || message == kLastWords;
}

static void Put(Pages *pages, uint8 byte) {
  if (pages->out < pages->limit) *pages->out++ = byte;
}

static void PutSpeed(Pages *pages, uint8 speed) {
  bool is_eu = (g_zenv.dialogue_flags & kEuEncodingFlag) != 0;
  Put(pages, is_eu ? kEuCommandByte : kUsSpeedByte);
  Put(pages, is_eu ? kEuSpeed | speed : speed);
}

static int BlanksOfALine(void) {
  bool is_wide = (g_zenv.dialogue_flags & kJapaneseFlag) != 0;
  size_t glyph = is_wide ? (size_t)DialogWide_GlyphOfUsLetter(kBlank) : kBlank;
  MemBlk widths = FindIndexInMemblk(g_zenv.dialogue_font_blk, 1);
  int width = glyph < widths.size ? widths.ptr[glyph] : 0;
  return kLineWidth / (width != 0 ? width : is_wide ? kWideBlankWidth
                                                    : kBlankWidth);
}

static void EmptyTheBox(Pages *pages) {
  int blanks = BlanksOfALine();
  PutSpeed(pages, kQuick);
  Put(pages, CutText_CommandByte(kCmd_Waitkey));
  for (int line = 0; line < kLines; line++) {
    Put(pages, CutText_CommandByte((uint8)(kCmd_Line1 + line)));
    for (int i = 0; i < blanks; i++) Put(pages, kBlank);
  }
  PutSpeed(pages, pages->speed);
  pages->line = 0;
}

static uint8 CmdOf(const uint8 *at, uint32 *packed) {
  *packed = Text_DecodeCmd(at[0], at + 1);
  return (*packed >> 1) & 0x1f;
}

// One command of the loaded message. Returns how many bytes it had.
static int Copy(Pages *pages, const uint8 *at, const uint8 *end) {
  uint32 packed, next = 0;
  uint8 cmd = CmdOf(at, &packed);
  int length = 1 + (int)(packed & 1);
  if (cmd == kCmd_Speed) pages->speed = (uint8)(packed >> 6);
  bool opens_page = cmd == kCmd_Waitkey && at + length < end && CmdOf(at + length, &next) == kCmd_Scroll;
  if (opens_page) {
    EmptyTheBox(pages);
  } else if (cmd == kCmd_Scroll && pages->line < kLines) {
    Put(pages, CutText_CommandByte((uint8)(kCmd_Line1 + pages->line++)));
  } else {
    if (cmd == kCmd_Waitkey) pages->line = kLines;
    for (int i = 0; i < length; i++) Put(pages, at[i]);
  }
  return length;
}

uint8 *TextPages_Rewrite(uint8 *end) {
  static uint8 loaded[kBufferBytes];
  uint8 *buf = messaging_text_buffer;
  size_t size = (size_t)(end - buf);
  if (!Handheld(kHandheld_PageTexts) || !IsPaged(dialogue_message_index) || size >= kBufferBytes) return end;
  memcpy(loaded, buf, size);
  Pages pages = {buf, buf + kBufferBytes - 1, 0, kLines};
  for (const uint8 *at = loaded; at < loaded + size;) at += Copy(&pages, at, loaded + size);
  return pages.out;
}
