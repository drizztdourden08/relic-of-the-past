/* @layer core-game-hooks @kind native */
// Two looks of the game's own item menu: its boxes without gaps, and brackets as the cursor. Both work
// on the tilemap in video memory, so the menu itself draws and reads what it always did.
#include "handheld.h"
#include "menus.h"

#include "game_hooks_internal.h"

enum {
  kSide = 32,
  kOutside = 0x207f,
  kInside = 0x24f5,
  kTileMask = 0x3ff,
  kCursorTop = 0x61,
  kItemMenu = 1,
  kGapRow = 20,
  kGapColumn = 20,        // between the left and the right boxes
  kGapColumnSplit = 21,   // the menu with single bottles is one column wider
  kBottleBoxColumn = 25,
  kBottleBoxSpare = 28,   // the empty line at the end of the bottles' own box
  kLastRow = 30,
  kActionsFrom = 21,
  kActionsTo = 29,
  kActionsEdge = 19,
};

// Without its upper and its lower part the circle around the item reads as a pair of brackets.
static void MakeBrackets(uint16 *tiles) {
  for (int i = 0; i < kSide * kSide; i++)
    if ((tiles[i] & kTileMask) == kCursorTop) tiles[i] = kInside;
}

static void DropRow(uint16 *tiles, int row, int from, int to) {
  for (int y = row; y < kLastRow; y++)
    for (int x = from; x < to; x++) tiles[y * kSide + x] = tiles[(y + 1) * kSide + x];
  for (int x = from; x < to; x++) tiles[kLastRow * kSide + x] = kOutside;
}

static void DropColumn(uint16 *tiles, int column) {
  for (int y = 0; y < kSide; y++) {
    uint16 *row = tiles + y * kSide;
    memmove(row + column, row + column + 1, (size_t)(kSide - 1 - column) * sizeof(uint16));
    row[kSide - 1] = kOutside;
  }
}

// The box of his actions ends one column before the wider box of the items above it.
static void WidenActions(uint16 *tiles) {
  for (int y = kActionsFrom; y <= kActionsTo; y++) {
    uint16 *row = tiles + y * kSide;
    if (row[kActionsEdge + 1] != kOutside || row[kActionsEdge] == kOutside) continue;
    row[kActionsEdge + 1] = row[kActionsEdge];
    row[kActionsEdge] = y == kActionsFrom || y == kActionsTo ? row[kActionsEdge - 1] : kInside;
  }
}

static void CloseGaps(uint16 *tiles) {
  int column = GameHook_BottlesApart() ? kGapColumnSplit : kGapColumn;
  bool shows_bottles = tiles[kGapRow * kSide + kBottleBoxColumn] != kOutside;
  DropRow(tiles, kGapRow, 0, column);
  DropRow(tiles, shows_bottles ? kBottleBoxSpare : kGapRow, column, kSide);
  DropColumn(tiles, column);
}

void GameHook_TilemapUploaded(uint16 *tiles) {
  if (main_module_index != MODULE_MENU || submodule_index != kItemMenu || g_pause_hide_mask)
    return;
  if (GameHook_BottlesApart())
    WidenActions(tiles);
  if (Handheld(kHandheld_BracketCursor))
    MakeBrackets(tiles);
  if (Handheld(kHandheld_TightMenu))
    CloseGaps(tiles);
}
