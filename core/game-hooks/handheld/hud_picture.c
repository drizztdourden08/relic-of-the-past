/* @layer core-game-hooks @kind native */
// Two looks of the game's own HUD: the item box beside the hearts, and no word above the hearts.
#include "handheld.h"
#include "menus.h"

#include "game_hooks_internal.h"

enum {
  kRow = 32,
  kBlank = 0x207f,
  kFlipX = 0x4000,
  kHeartsColumn = 20,
  kBoxOldColumn = 4,
  kBoxNewColumn = 16,
  kBoxWide = 4,
  kBoxHigh = 4,
  kCounters = 8,
  kCountersEnd = 20,
  kCounterRows = 2,
  kStep = 3,
  kBombIcon = 0x2c88,
  kBombColumn = 13,      // with four digits of Rupees; one column further left with three
  kMeterCorner = 0x6850,
  kMeterSide = 0x6854,
  kBoxCorner = 0x685c,
  kBoxSide = 0x685d,
  kBoxCornerLow = 0xe85c,
};

// The counters go three columns to the left. With four digits of Rupees all behind them goes one more.
static void MoveCounters(uint16 *tiles) {
  bool is_wide = tiles[kBombColumn] == kBombIcon;
  for (int y = 0; y < kCounterRows; y++) {
    uint16 *row = tiles + y * kRow;
    uint16 old[kCountersEnd];
    memcpy(old, row, sizeof(old));
    for (int x = kBoxOldColumn + 1; x < kCountersEnd; x++) row[x] = kBlank;
    for (int x = kCounters; x < kCountersEnd; x++) {
      int step = kStep + (is_wide && x >= kBombColumn);
      if (x - step > kBoxOldColumn && x - step < kBoxNewColumn) row[x - step] = old[x];
    }
  }
}

static void MoveItemBox(uint16 *tiles) {
  uint16 box[kBoxHigh][kBoxWide];
  for (int y = 0; y < kBoxHigh; y++) {
    uint16 *from = tiles + y * kRow + kBoxOldColumn;
    memcpy(box[y], from, sizeof(box[y]));
    box[y][0] = y == 0 ? kBoxCorner : y == kBoxHigh - 1 ? kBoxCornerLow
                                                        : kBoxSide;
    from[0] = y == 0 ? kMeterCorner : kMeterSide;
    for (int x = 1; x < kBoxWide; x++) from[x] = kBlank;
  }
  MoveCounters(tiles);
  for (int y = 0; y < kBoxHigh; y++)
    memcpy(tiles + y * kRow + kBoxNewColumn, box[y], sizeof(box[y]));
}

void GameHook_HudUploaded(uint16 *tiles) {
  if (g_hud_hide_mask)
    return;
  if (Handheld(kHandheld_NoLifeWord))
    for (int x = kHeartsColumn; x < kRow; x++) tiles[x] = kBlank;
  if (Handheld(kHandheld_ItemBoxByHearts))
    MoveItemBox(tiles);
}
