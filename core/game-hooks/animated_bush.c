/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "animated_bush.h"
#include "corrected_tiles.h"

// Each listed tile word occurs only in its bush block of the supplied light or dark overworld tileset.
int BushQuarter(uint16 word) {
  const uint16 tile = word & ~0x4000;
  if (tile == 0x1980 || tile == 0x0d83) return (word >> 14) & 1;
  if (tile == 0x1990 || tile == 0x0d93) return 2 + ((word >> 14) & 1);
  return -1;
}

int BushBend(int x, int y, int dx, int dy, int direction, int tick) {
  static const int8 wind[] = {0, 1, 0, -1};
  const int horizontal = (direction & 1) - ((direction >> 1) & 1);
  const int vertical = ((direction >> 2) & 1) - ((direction >> 3) & 1);
  if ((horizontal || vertical) && abs(dx) <= 18 && abs(dy) <= 17 && dx * horizontal + dy * vertical >= -4) {
    if (horizontal) return horizontal * 2;
    return dx < 0 ? -2 : 2;
  }
  return wind[((tick >> 4) + x / 2 + y / 4) & 3];
}

void BushGroundPixels(const uint16 *pictures, uint16 word, int bend, uint8 *out) {
  const int quarter = BushQuarter(word);
  const uint16 source = word & ~0x4000;
  for (int i = 0; i < 64; i++) {
    const int y = (quarter >> 1) * 8 + i / 8;
    const int shift = abs(bend) == 2 ? (y < 5 ? bend : y < 10 ? bend / 2
                                                              : 0)
                                     : (y < 6 ? bend : 0);
    const int x = IntMin(15, IntMax(0, (quarter & 1) * 8 + i % 8 - shift));
    const uint16 half = source | (x >= 8 ? 0x4000 : 0);
    out[i] = CorrectedTiles_Pixel(pictures, half, x & 7, y & 7);
  }
}
