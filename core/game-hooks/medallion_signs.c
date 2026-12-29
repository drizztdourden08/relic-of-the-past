/* @layer core-game-hooks @kind native */
// The picture on the ground before Misery Mire and Turtle Rock (kSeedTables_Gate, medallion_gates.c).
//
// Both places show a round disc with a symbol: the bolt of Ether, the wave of Quake. A disc is two
// 8x8 characters and the same two turned by half for its lower part. All three symbols look the same
// turned by half, so two characters are enough for each.
//
// The hook redraws the inside of the disc in those characters, in the disc's own two colours, and
// leaves its rim and all around it. It looks at the characters themselves, by their sum: they are only
// ever in video memory while the graphics of that place are loaded, and a reload brings the original
// back, which the next frame redraws. The original characters are kept and put back when the seed is
// disarmed, so an untouched game draws the vendored picture.
#include "game_hooks_internal.h"
#include "medallion_gates.h"

enum {
  kPictureRows = 8,
  kCharWords = 16,
  kBgChars = 0x2000,
  kSigns = 2,
  kSymbols = 4,
};

typedef struct GroundSign {
  uint16 chars[2];  // left and right, the upper half of the disc
  uint16 sums[2];   // of the vendored characters
  uint8 line, fill;
} GroundSign;

static const GroundSign kSign[kSigns] = {
  {{0x17c, 0x16c}, {0xc7c5, 0xbdf4}, 0xc, 0xa},
  {{0x11e, 0x11f}, {0x716e, 0x18ea}, 0xd, 0xa},
};

// Sixteen pixels a row, the leftmost in bit 15. The symbols are this project's own drawing after the
// medallions the player holds; entry 0 is an empty disc.
static const uint16 kInside[kPictureRows] = {0, 0, 0x03c0, 0x0ff0, 0x1ff8, 0x1ff8, 0x3ffc, 0x3ffc};
static const uint16 kSymbol[kSymbols][kPictureRows] = {
  {0},
  {0, 0, 0x0300, 0x0600, 0x0600, 0x0478, 0x059c, 0x03c4},
  {0, 0, 0x0100, 0x0100, 0x0300, 0x0300, 0x0700, 0x07f0},
  {0, 0, 0, 0, 0, 0, 0x0610, 0x0f38},
};

static uint16 g_original[kSigns][2][kCharWords];
static uint16 g_drawn_sum[kSigns][2];

static uint16 SumOf(const uint16 *words) {
  uint16 sum = 0;
  for (int i = 0; i < kCharWords; i++) {
    sum = sum * 31 + (words[i] & 0xff);
    sum = sum * 31 + (words[i] >> 8);
  }
  return sum;
}

static uint8 Plane(uint8 old, uint8 inside, uint8 symbol, const GroundSign *sign, int bit) {
  uint8 line = (sign->line >> bit & 1) ? symbol : 0;
  uint8 fill = (sign->fill >> bit & 1) ? (uint8)~symbol : 0;
  return (old & ~inside) | (inside & (line | fill));
}

static void DrawHalf(uint16 *dst, const uint16 *original, const GroundSign *sign, int half, const uint16 *symbol) {
  int shift = half == 0 ? 8 : 0;
  for (int y = 0; y < kPictureRows; y++) {
    uint8 inside = (uint8)(kInside[y] >> shift), pixels = (uint8)(symbol[y] >> shift);
    for (int pair = 0; pair < 2; pair++) {
      uint16 word = original[y + pair * kPictureRows];
      uint8 low = Plane((uint8)word, inside, pixels, sign, pair * 2);
      uint8 high = Plane((uint8)(word >> 8), inside, pixels, sign, pair * 2 + 1);
      dst[y + pair * kPictureRows] = low | high << 8;
    }
  }
}

static bool Redraws(int gate) {
  uint8 asks = MedallionGates_Asks(gate);
  return asks != kGateAsks_Nothing && (asks != kGateAsks_Original || MedallionGates_SignsHidden());
}

void GameHook_MedallionSigns(uint16 *vram) {
  for (int i = 0; i < kSigns; i++) {
    const GroundSign *sign = &kSign[i];
    for (int half = 0; half < 2; half++) {
      uint16 *words = vram + kBgChars + sign->chars[half] * kCharWords;
      uint16 sum = SumOf(words);
      if (sum == sign->sums[half])
        memcpy(g_original[i][half], words, sizeof(g_original[i][half]));
      else if (g_drawn_sum[i][half] == 0 || sum != g_drawn_sum[i][half])
        continue;
      if (Redraws(i))
        DrawHalf(words, g_original[i][half], sign, half, kSymbol[MedallionGates_SignsHidden() ? 0 : MedallionGates_Asks(i)]);
      else
        memcpy(words, g_original[i][half], sizeof(g_original[i][half]));
      g_drawn_sum[i][half] = SumOf(words);
    }
  }
}
