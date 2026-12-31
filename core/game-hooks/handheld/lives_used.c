/* @layer core-game-hooks @kind native */
// The last line of the credits says "TOTAL LIVES USED".
//
// A line of the credits is its column, twice its letters less one, and a letter code each. The large
// letters take two lines, the upper halves and the lower halves, each from A on. Only the original's own
// line is exchanged: a language that brings other credits keeps them.
#include "text.h"

#include <string.h>

#include "handheld.h"

enum { kColumn = 4,
       kUpperA = 0x5d,
       kLowerA = 0x83,
       kSpace = 0x9f,
       kHead = 2,
       kMostLetters = 18 };

static const char kGamesPlayed[] = "TOTAL GAMES PLAYED";
static const char kLivesUsed[] = "TOTAL LIVES USED";

static int WriteLine(uint8 *line, const char *words, uint8 first) {
  int letters = (int)strlen(words);
  line[0] = kColumn;
  line[1] = (uint8)(letters * 2 - 1);
  for (int i = 0; i < letters; i++) line[kHead + i] = words[i] == ' ' ? kSpace : (uint8)(first + words[i] - 'A');
  return kHead + letters;
}

const uint8 *LivesUsed_Line(const uint8 *line) {
  static uint8 wanted[kHead + kMostLetters];
  static const uint8 kRows[] = {kUpperA, kLowerA};
  if (!Handheld(kHandheld_LivesUsedWord)) return line;
  for (int row = 0; row < (int)sizeof(kRows); row++) {
    int size = WriteLine(wanted, kGamesPlayed, kRows[row]);
    if (memcmp(line, wanted, size) != 0) continue;
    WriteLine(wanted, kLivesUsed, kRows[row]);
    return wanted;
  }
  return line;
}
