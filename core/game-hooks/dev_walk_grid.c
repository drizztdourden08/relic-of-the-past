/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "dev_walk.h"
#include <stdlib.h>

enum { kGridBytes = kDevWalkFloorCells * 2,
       kEmptyTile = 0x1ec };

static uint8 *g_grid;

bool DevWalkGrid_Allocate(void) {
  if (!g_grid) g_grid = malloc(kGridBytes);
  return g_grid != NULL;
}

static bool IsVoidTile(int layer, int row, int col) {
  const uint16 *tiles = layer ? dung_bg1 : dung_bg2;
  uint16 tile = tiles[(row & 63) * 64 + (col & 63)];
  if (tile == kEmptyTile) return true;
  return layer && (tile == tiles[0] || tile == tiles[1] || tile == tiles[64] || tile == tiles[65]);
}

static bool IsVoidCell(int layer, int row, int col) {
  return IsVoidTile(layer, row, col) && IsVoidTile(layer, row, col + 1) && IsVoidTile(layer, row + 1, col)
      && IsVoidTile(layer, row + 1, col + 1);
}

static bool IsFloorCell(int layer, int row, int col) {
  if (row < 1 || col < 0 || row > 62 || col > 62) return false;
  return g_grid[layer * kDevWalkFloorCells + row * kDevWalkSpan + col] == kDevWalkCell_Free && !IsVoidCell(layer, row, col);
}

static bool IsEmptyCell(int layer, int row, int col) {
  for (int at = 0; at < 9; at++)
    if (IsFloorCell(layer, row + at / 3 - 1, col + at % 3 - 1)) return false;
  return true;
}

static void MarkVoid(int layer) {
  for (int cell = 0; cell < 64 * 64; cell++) {
    int row = cell / 64, col = cell % 64;
    uint8 *mark = &g_grid[layer * kDevWalkFloorCells + row * kDevWalkSpan + col];
    if (*mark == kDevWalkCell_Free && IsEmptyCell(layer, row, col)) *mark = kDevWalkCell_Pending;
  }
  for (int at = layer * kDevWalkFloorCells; at < (layer + 1) * kDevWalkFloorCells; at++)
    if (g_grid[at] == kDevWalkCell_Pending) g_grid[at] = kDevWalkCell_Void;
}

void DevWalkGrid_Fill(const DevArea *area) {
  memset(g_grid, kDevWalkCell_OutOfBounds, kGridBytes);
  int cols = clampi(area->w >> 3, 0, kDevWalkSpan), rows = clampi(area->h >> 3, 0, kDevWalkSpan);
  for (int layer = 0; layer < (player_is_indoors ? 2 : 1); layer++) {
    for (int cell = 0; cell < kDevWalkFloorCells; cell++) {
      int row = cell / kDevWalkSpan, col = cell % kDevWalkSpan;
      if (row < 1 || row >= rows || col >= cols) continue;
      g_grid[layer * kDevWalkFloorCells + cell] = (uint8)DevWalkSim_CellAt((uint16)(area->ox + col * 8), (uint16)(area->oy + row * 8 - 8), layer);
    }
    if (player_is_indoors) MarkVoid(layer);
  }
}

const uint8 *DevWalkGrid_Bytes(void) { return g_grid; }

EMSCRIPTEN_KEEPALIVE
int WasmDevWalkGrid(void) {
  return DevTeleport_Gate() ? (int)(uintptr_t)g_grid : 0;
}
