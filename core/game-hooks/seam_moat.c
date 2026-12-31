/* @layer core-game-hooks @kind native */
// The moat around the Pyramid. The two areas beside it and the one above have its outer half, and the Pyramid's own area
// shows its plain backdrop there. The moat goes on around the backdrop, with the bank the game draws where a moat turns.
#include "game_hooks_internal.h"
#include "seam_moat.h"

enum {
  kAcross = 128,
  // The rows of the backdrop. The two rows below them hold the pattern of the banks at the sides.
  kRows = 20,
  kLeftBank = 10,
  kRightBank = 12,
  // Where the bank above begins, and how far its corner reaches from the sides.
  kTopBank = 3,
  kTopRows = 5,
  kCorner = 8,
  kLeftCorner = 2,
  kRightCorner = 123,
  kWater = 0x1dfe,
  kFlip = 0x4000,
  kKeep = 0,
};

static const uint16 kCornerWords[kTopRows][kCorner] = {
  {0x1dfe, 0x1dfe, 0x1dfe, 0x1dfe, 0x1dfe, 0x1dfe, 0xddd3, 0x9dd0},
  {0x1dfe, 0x1dfe, 0x1dfe, 0x1dfe, 0x9dfe, 0xddd3, 0x5dd4, 0x9dc0},
  {0x1dfe, 0x1dfe, 0x1dfe, 0x1dfe, 0xddd3, 0x5dd4, 0x5dce, 0x49e0},
  {0x1dfe, 0x1dfe, 0x9dfe, 0xddd3, 0x5dd4, 0x5dce, 0x4844, 0x484d},
  {0x1dfe, 0x1dfe, 0xddd3, 0x5dd4, 0x5dce, 0x4854, 0x484d, 0x086c},
};
static const uint16 kTopWords[kTopRows] = {0xddd0, 0xddc0, 0x09e0, 0x084c, 0x087d};

static uint16 TopWord(int x, int row) {
  const int left = x - kLeftCorner, right = kRightCorner - x;
  if (left < 0 || right < 0) return kWater;
  if (left < kCorner) return kCornerWords[row][left];
  if (right < kCorner) return kCornerWords[row][right] ^ kFlip;
  return x & 1 && row < kTopRows - 1 ? kTopWords[row] ^ kFlip : kTopWords[row];
}

uint16 SeamMoat_Word(const uint16 *map, int across, int x, int y) {
  if (y >= kRows || x >= kAcross) return kKeep;
  if (y < kTopBank) return kWater;
  if (y < kTopBank + kTopRows) return TopWord(x, y - kTopBank);
  if (x < kLeftBank || x >= kAcross - kRightBank) return map[(kRows + (y & 1)) * across + x];
  return kKeep;
}
