/* @layer core-game-hooks @kind native */
// An original fan of narrow leaves. Only the upper leaves lean, keeping the stem rooted during the cycle.
#include "game_hooks_internal.h"
#include "animated_bush.h"
#include "corrected_tiles.h"
#include "handheld/looks.h"

static const char kLeaves[16][17] = {
  "................",
  ".......44.......",
  "..34...354......",
  "...543.254..44..",
  "...2543254.453..",
  ".43.254254453...",
  ".354.2543443.34.",
  "..354.254334453.",
  ".2.354.3544532..",
  ".332254343532...",
  "..2333434332344.",
  "...23334334453..",
  "....223334532...",
  ".....2223322....",
  "......12121.....",
  ".......111......",
};

// Each listed tile word occurs only in its bush block of the supplied light or dark overworld tileset.
int BushQuarter(uint16 word) {
  const uint16 tile = word & ~0x4000;
  if (tile == 0x1980 || tile == 0x0d83) return (word >> 14) & 1;
  if (tile == 0x1990 || tile == 0x0d93) return 2 + ((word >> 14) & 1);
  return -1;
}

void BushPixels(int quarter, int tick, bool held, uint8 *out) {
  static const int8 breeze[] = {0, 1, 1, 0, 0, -1, -1, 0};
  static const uint8 ground[] = {0, 9, 14, 15, 11, 12};
  static const uint8 carried[] = {0, 9, 11, 12, 15, 14};
  for (int i = 0; i < 64; i++) {
    const int y = (quarter >> 1) * 8 + i / 8;
    int phase = ((tick >> 3) + (y < 5 ? 1 : 0)) & 7;
    const int x = (quarter & 1) * 8 + i % 8 - (y < 9 ? breeze[phase] : 0);
    const char pixel = x >= 0 && x < 16 ? kLeaves[y][x] : '.';
    out[i] = pixel == '.' ? 0 : (held ? carried : ground)[pixel - '0'];
  }
}
