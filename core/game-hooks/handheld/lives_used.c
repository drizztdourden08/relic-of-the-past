/* @layer core-game-hooks @kind native */
// The last line of the credits counts the lives that were used.
//
// The line stands on the row of the last counter, in large letters: one row of upper halves, one of lower
// halves. The host sends the words of the player's language and which font that language's credits are drawn
// with (kLangTbl_LivesUsed). Without words only the original's own English line is exchanged, so credits in
// letters nobody has words for stay as they are.
#include "text.h"

#include "game_hooks_internal.h"
#include "handheld.h"

enum { kRowHead = 3,   // the blank row the game writes first
       kLineHead = 2,  // address and length
       kRows = 2,
       kLastCounter = 13,
       kTotalScroll = 0x310,
       kCounterColumn = 24,
       kMostLetters = 23 };

// Where a credits font keeps its letters. The letters stand in runs of the tile sheet.
enum { kFont_Us,
       kFont_European,
       kFont_Japanese,
       kFont_Count };
typedef struct CreditsFont {
  uint16 blank, letter_i;  // 0: the I stands in its run
  uint16 runs[3];          // the tile of a letter is that of its run and its place in the alphabet
  uint8 ends[2];           // the letter that starts the next run
} CreditsFont;
static const CreditsFont kFonts[kFont_Count] = {
  [kFont_Us] = {0x3ca9, 0x3caf, {0x3c00, 0x3c10, 0x3c10}, {16, 26}},
  [kFont_European] = {0x3ca9, 0x3ce0, {0x3c00, 0x3c10, 0x3c10}, {16, 26}},
  [kFont_Japanese] = {0x3d88, 0, {0x3d4a, 0x3d5a, 0x3d6a}, {6, 22}},
};
enum { kLowerHalf = 0x10 };

typedef struct LineText {
  uint8 font;
  char letters[kMostLetters];
} LineText;

static const LineText kGamesPlayed = {kFont_Us, "TOTAL GAMES PLAYED"};
static const LineText kLivesUsed = {kFont_Us, "TOTAL LIVES USED"};

static int LengthOf(const LineText *text) {
  int length = 0;
  while (length < kMostLetters && text->letters[length] != 0) length++;
  return length;
}

static uint16 TileOf(const CreditsFont *font, char letter, int row) {
  if (letter < 'A' || letter > 'Z') return font->blank;
  int place = letter - 'A';
  int run = place < font->ends[0] ? 0 : place < font->ends[1] ? 1
                                                              : 2;
  uint16 upper = letter == 'I' && font->letter_i != 0 ? font->letter_i : font->runs[run] + place;
  return upper + row * kLowerHalf;
}

static bool IsLine(const uint16 *tiles, int count, const LineText *text, int row) {
  if (count != LengthOf(text)) return false;
  for (int i = 0; i < count; i++)
    if (tiles[i] != TileOf(&kFonts[text->font], text->letters[i], row)) return false;
  return true;
}

static const LineText *WordsFor(const uint16 *tiles, int count, int row) {
  const LineText *host = (const LineText *)g_language_screens.table[kLangTbl_LivesUsed];
  if (host != NULL && LanguageScreens_On()) return host;
  return IsLine(tiles, count, &kGamesPlayed, row) ? &kLivesUsed : NULL;
}

static int RowOfTotal(void) {
  const uint16 *scrolls = (const uint16 *)LanguageScreens_Pick(kLangTbl_CreditsScrollY, NULL);
  return (scrolls != NULL ? scrolls[kLastCounter] : kTotalScroll) / 2;
}

uint16 *LivesUsed_Row(uint16 *end) {
  int row = R18 - RowOfTotal();
  if (!Handheld(kHandheld_LivesUsedWord) || row < 0 || row >= kRows) return end;
  uint16 *line = vram_upload_data + (vram_upload_offset >> 1) + kRowHead, *tiles = line + kLineHead;
  const LineText *text = WordsFor(tiles, (int)(end - tiles), row);
  int length = text == NULL ? 0 : LengthOf(text);
  if (length == 0) return end;
  int font = LanguageScreens_PieceOn(kLangGfx_Ending) && text->font < kFont_Count ? text->font : kFont_Us;
  line[0] = swap16(R16 + IntMin(swap16(line[0]) - R16, kCounterColumn - length));
  line[1] = swap16(length * 2 - 1);
  for (int i = 0; i < length; i++) tiles[i] = TileOf(&kFonts[font], text->letters[i], row);
  return tiles + length;
}
