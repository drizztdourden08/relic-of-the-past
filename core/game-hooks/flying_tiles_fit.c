/* @layer core-game-hooks @kind native */
// The place of a flying tile pattern in its room (flying_tiles.h).
//
// The rooms differ: spikes leave six columns free in one, blocks, pots and a cut corner stand in
// another. A layout goes to the middle of the vendored pattern's own box first, then a cell or two
// around it, each time as drawn and mirrored.
#include "game_hooks_internal.h"
#include "flying_tiles.h"

enum {
  kCellPx = 16,
  kQuadrantCells = 16,
  kMiddleTwice = 16,     // twice the middle column of the vendored box (0x50 to 0xaf)
  kMiddleRowTwice = 18,  // twice its middle row (0x60 to 0xbf)
  kLinkClearance = 24,
  kRowPitch = 64,        // 8 pixel tiles in one row of the attribute table
  kPlainFloor = 0,
};

static const int8 kShifts[][2] = {
  {0, 0},
  {0, -1},
  {0, 1},
  {-1, 0},
  {1, 0},
  {-1, -1},
  {1, -1},
  {-1, 1},
  {1, 1},
  {0, -2},
  {-2, 0},
  {2, 0},
};

uint8 FlyingTiles_CellAt(const FlyingTileLayout *layout, const FlyingTileSpot *spot, int i) {
  uint8 cell = layout->cells[i];
  uint8 x = cell & 0xf, y = cell >> 4;
  if (spot->mirrored)
    x = layout->width - 1 - x;
  return (spot->x + x) | (spot->y + y) << 4;
}

static bool IsPlainFloor(int k, uint8 cell) {
  int x = (overlord_x_hi[k] & 1) << 8 | (cell & 0xf) << 4;
  int y = (overlord_y_hi[k] & 1) << 8 | (cell & 0xf0);
  const uint8 *attr = &dung_bg2_attr_table[(y >> 3) * kRowPitch + (x >> 3)];
  return attr[0] == kPlainFloor && attr[1] == kPlainFloor && attr[kRowPitch] == kPlainFloor && attr[kRowPitch + 1] == kPlainFloor;
}

static bool IsUnderLink(int k, uint8 cell) {
  int x = (overlord_x_hi[k] << 8 | (cell & 0xf) << 4) + kCellPx / 2;
  int y = (overlord_y_hi[k] << 8 | (cell & 0xf0)) + kCellPx / 2;
  int dx = x - (link_x_coord + kCellPx / 2), dy = y - (link_y_coord + kCellPx);
  return dx > -kLinkClearance && dx < kLinkClearance && dy > -kLinkClearance && dy < kLinkClearance;
}

static bool Fits(int k, const FlyingTileLayout *layout, const FlyingTileSpot *spot) {
  if (spot->x + layout->width > kQuadrantCells || spot->y + layout->height > kQuadrantCells)
    return false;
  for (int i = 0; i < layout->count; i++) {
    uint8 cell = FlyingTiles_CellAt(layout, spot, i);
    if (!IsPlainFloor(k, cell) || IsUnderLink(k, cell))
      return false;
  }
  return true;
}

bool FlyingTiles_FindSpot(int k, const FlyingTileLayout *layout, FlyingTileSpot *spot) {
  int left = (kMiddleTwice - layout->width) / 2, top = (kMiddleRowTwice - layout->height) / 2;
  for (size_t i = 0; i < countof(kShifts) * 2; i++) {
    int x = left + kShifts[i / 2][0], y = top + kShifts[i / 2][1];
    if (x < 0 || y < 0)
      continue;
    *spot = (FlyingTileSpot){(uint8)x, (uint8)y, (i & 1) != 0};
    if (Fits(k, layout, spot))
      return true;
  }
  return false;
}
