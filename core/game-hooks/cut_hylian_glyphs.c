/* @layer core-game-hooks @kind native */
// The Hylian script of the Japanese game (kCutContent_LargeHylianGlyphs).
//
// Three texts are written in Hylian: the tablets that ask for the Book of Mudora and the plate in
// the desert. The Japanese cartridge draws them with three large glyphs, eleven pixels wide, set in
// short groups with gaps between them. The other cartridges redrew the glyphs at eight pixels and
// run them together in full lines.
//
// With the option on those three texts are shown as the Japanese game shows them: the same three
// signs in the Japanese order, with its gaps, drawn with the large glyphs. The glyphs are not shipped.
// They come from the dialogue font of the host's Japanese graphics pack, read from the player's own
// Japanese cartridge at import.
//
// The swap applies only while the loaded text is what this file expects: nothing but the three
// Hylian letters and line starts. A language set that writes these texts another way keeps its own.
// Nothing is kept between the load and the draw: the draw asks the same question of the text buffer
// again, so a save state made while a tablet is open draws the same way after it is loaded.
//
// With the option off, Vanilla Safe on, no pack, or a Japanese set (which has the large glyphs as its
// own font), the loaded text and the draw are the vendored ones.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kJapaneseFlag = 4,
  kPackDialogueFont = 0x4a,  // the pack entry that holds the Japanese dialogue font
  kCmd_Line1 = kCutTextCmd_Line1,
  kCmd_Line3 = 15,
  kCmd_End = 24,
  kCmd_IsLetter = 25,
  kAnkh = 0x47,              // the three Hylian letters of the other cartridges
  kWaves = 0x48,
  kSnake = 0x49,
  kSpace = 0x59,
  kSnakeGlyph = 221,         // the same three signs in the Japanese font
  kAnkhGlyph = 222,
  kWavesGlyph = 223,
  kSpaceGlyph = 255,
  kEndByte = 0x7f,           // the end of a message in both encodings
  kScanBytes = 64,
  kTexts = 3,
  kLines = 3,
};

// The Japanese layout of each text, a line per string: s the snake, a the ankh, w the waves.
typedef struct {
  uint16 message;
  const char *lines[kLines];
} HylianText;

static const HylianText kLayout[kTexts] = {
  {182, {"sww sww aww", "  a swws a", "sww assa wwa"}},
  {188, {"  ssaw swws", "   a wsaw", "  wwsw aasa"}},
  {269, {"aa aswaw wsw", "wss wsswa", "wwsaw swaas"}},
};

// The engine's command decoder (messaging.c, not in its header).
uint32 Text_DecodeCmd(uint8 a, const uint8 *src);

static uint8 CmdOf(uint32 packed) { return (packed >> 1) & 0x1f; }
static uint16 ParamOf(uint32 packed) { return (uint16)(packed >> 6); }

static bool IsHylianLetter(uint16 letter) {
  return letter == kAnkh || letter == kWaves || letter == kSnake || letter == kSpace;
}

static const HylianText *Layout(void) {
  for (int i = 0; i < kTexts; i++)
    if (kLayout[i].message == dialogue_message_index) return &kLayout[i];
  return NULL;
}

static MemBlk PackFont(void) {
  uint32 size = 0;
  const uint8 *font = JaGraphics_Entry(kPackDialogueFont, &size);
  return (MemBlk){font, font != NULL ? size : 0};
}

// Whether the text buffer holds a Hylian text and nothing else, up to its end.
static bool BufferIsHylian(void) {
  const uint8 *p = messaging_text_buffer;
  bool any = false;
  for (int i = 0; i < kScanBytes; i++) {
    uint32 packed = Text_DecodeCmd(p[i], &p[i + 1]);
    uint8 cmd = CmdOf(packed);
    if (cmd == kCmd_End) return any;
    if ((packed & 1) != 0) return false;
    bool letter = cmd == kCmd_IsLetter && IsHylianLetter(ParamOf(packed));
    if (!letter && (cmd < kCmd_Line1 || cmd > kCmd_Line3)) return false;
    any = any || letter;
  }
  return false;
}

static bool Applies(void) {
  if ((enhanced_features4 & kCutContent_LargeHylianGlyphs) == 0 || Layout() == NULL) return false;
  if ((g_zenv.dialogue_flags & kJapaneseFlag) != 0 || PackFont().ptr == NULL) return false;
  return BufferIsHylian();
}

static uint8 LetterOf(char sign) {
  switch (sign) {
    case 's': return kSnake;
    case 'a': return kAnkh;
    case 'w': return kWaves;
    default: return kSpace;
  }
}

// End of the message load (cut_text_load.c): |end| is where the loaded text stops. Returns the new
// end, after the Japanese layout when the option applies.
uint8 *CutHylian_Layout(uint8 *end) {
  *end = kEndByte;
  if (!Applies()) return end;
  const HylianText *text = Layout();
  uint8 *dst = messaging_text_buffer;
  for (int line = 0; line < kLines; line++) {
    if (line != 0) *dst++ = CutText_CommandByte((uint8)(kCmd_Line1 + line));
    for (const char *sign = text->lines[line]; *sign != 0; sign++) *dst++ = LetterOf(*sign);
  }
  *dst = kEndByte;
  return dst;
}

// The draw of letter |c| (dialog_wide_glyphs.c): the large glyph that stands for it and the font to
// take it from, or -1 when the letter is drawn the vendored way.
int CutHylian_Glyph(int c, MemBlk *font) {
  if (!IsHylianLetter((uint16)c) || !Applies()) return -1;
  *font = PackFont();
  switch (c) {
    case kSnake: return kSnakeGlyph;
    case kAnkh: return kAnkhGlyph;
    case kWaves: return kWavesGlyph;
    default: return kSpaceGlyph;
  }
}
