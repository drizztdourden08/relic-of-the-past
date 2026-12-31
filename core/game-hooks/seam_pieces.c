/* @layer core-game-hooks @kind native */
// Which cells of an area show another word so that its picture goes on over the border (seam_pieces.h).
#include "game_hooks_internal.h"
#include "corrected_tiles.h"
#include "seam_pieces.h"
#include "seam_pieces_table.h"

enum {
  kNumberMask = 0x3ff,
  kPaletteMask = 0x1c00,
  kPaletteShift = 10,
  kColorsInRow = 16,
  kAreaPyramid = 0x5b,
  kAreaSkullWoods = 0x40,
  // The moat of the Pyramid ends at the backdrop in the upper rows. The two rows below it are its pattern.
  kMoat_Rows = 20,
  kMoat_Columns = 10,
  // The trees of the Skull Woods whose feet stand in the area below have the palette row of that area.
  kTree_Rows = 6,
  kTree_NeighborPalette = 0x1000,
  kTree_FirstRow = 112,
};

static SeamCell s_cells[kSeam_MaxCells];
static int s_cell_count;
static SeamPiece s_laid[kSeam_MaxLaid];
static int s_laid_count;

static bool s_is_asked;

// Until the land without borders has its switch (fluid/fluid_world.h), a harness asks here.
EMSCRIPTEN_KEEPALIVE
void WasmSeamPiecesSet(int on) { s_is_asked = on != 0; }

bool SeamPieces_On(void) { return s_is_asked && !player_is_indoors; }

static void Add(int cell, uint16 was, uint16 word, int laid) {
  if (s_cell_count < kSeam_MaxCells) s_cells[s_cell_count++] = (SeamCell){(uint16)cell, was, word, (int16)laid};
}

static int LaidFor(const SeamPiece *piece) {
  for (int i = 0; i < s_laid_count; i++)
    if (s_laid[i].word == piece->word && s_laid[i].ground == piece->ground) return i;
  if (s_laid_count == kSeam_MaxLaid) return -1;
  s_laid[s_laid_count] = *piece;
  return s_laid_count++;
}

static void FindPieces(const SeamArea *area, const uint16 *map, int across, int down) {
  for (int i = 0; i < area->count; i++) {
    const SeamPiece *piece = &area->pieces[i];
    const int x = piece->cell % kSeam_Side, y = piece->cell / kSeam_Side;
    if (x >= across || y >= down || map[y * across + x] != piece->was) continue;
    Add(piece->cell, piece->was, piece->word, piece->ground != 0 ? LaidFor(piece) : -1);
  }
}

static void FindMoat(const uint16 *map, int across, int down) {
  if (across < kSeam_Side || down < kMoat_Rows + 2) return;
  const uint16 backdrop = map[0];
  for (int y = 0; y < kMoat_Rows; y++) {
    for (int i = 0; i < 2 * kMoat_Columns; i++) {
      const int x = i < kMoat_Columns ? i : kSeam_Side - 2 * kMoat_Columns + i;
      if (map[y * across + x] == backdrop) Add(y * kSeam_Side + x, backdrop, map[(kMoat_Rows + (y & 1)) * across + x], -1);
    }
  }
}

// The row of a tree a tile belongs to, from the top of its crown, or -1.
static int TreeRowOf(uint16 word) {
  static const uint8 kNumbers[kTree_Rows][6] = {
    {0x3c, 0x3d, 0x3e, 0x13, 0x14, 0x15}, {0x00, 0x01, 0x02, 0x0e, 0x0e, 0x0e}, {0x10, 0x11, 0x12, 0x0f, 0x0f, 0x0f},
    {0x20, 0x21, 0x22, 0x1f, 0x1f, 0x1f}, {0x30, 0x31, 0x32, 0x2f, 0x2f, 0x2f}, {0x03, 0x04, 0x05, 0x3f, 0x3f, 0x3f},
  };
  const int number = word & kNumberMask;
  for (int row = 0; row < kTree_Rows; row++)
    for (int i = 0; i < 6; i++)
      if (kNumbers[row][i] == number) return row;
  return -1;
}

static bool IsTaken(int cell) {
  for (int i = 0; i < s_cell_count; i++)
    if (s_cells[i].cell == cell) return true;
  return false;
}

static void FindLastTrees(const uint16 *map, int across, int down) {
  if (across < kSeam_Side || down < kSeam_Side) return;
  for (int x = 0; x < kSeam_Side; x++) {
    int before = kTree_Rows;
    for (int y = kSeam_Side - 1; y > kTree_FirstRow; y--) {
      const uint16 word = map[y * across + x];
      const int row = TreeRowOf(word), cell = y * kSeam_Side + x;
      if (row < 0 || row >= before || IsTaken(cell)) break;
      Add(cell, word, (uint16)((word & ~kPaletteMask) | kTree_NeighborPalette), -1);
      before = row;
    }
  }
}

int SeamPieces_Find(int area, const uint16 *map, int across, int down, const SeamCell **cells) {
  s_cell_count = s_laid_count = 0;
  *cells = s_cells;
  if (!SeamPieces_On()) return 0;
  for (size_t i = 0; i < countof(kSeamAreas); i++)
    if (kSeamAreas[i].area == area) FindPieces(&kSeamAreas[i], map, across, down);
  if (area == kAreaPyramid) FindMoat(map, across, down);
  if (area == kAreaSkullWoods) FindLastTrees(map, across, down);
  return s_cell_count;
}

void SeamPieces_Lay(uint16 *tiles, int area) {
  const SeamCell *cells;
  const int count = SeamPieces_Find(area, tiles, kSeam_Side, kSeam_Side, &cells);
  for (int i = 0; i < count; i++) tiles[cells[i].cell] = cells[i].word;
}

uint16 SeamLaid_Word(int laid) { return s_laid[laid].word; }

bool SeamLaid_IsSource(int number) {
  for (int i = 0; i < s_laid_count; i++)
    if ((s_laid[i].word & kNumberMask) == number || (s_laid[i].ground & kNumberMask) == number) return true;
  return false;
}

static int Apart(uint16 one, uint16 other) {
  int sum = 0;
  for (int shift = 0; shift < 15; shift += 5) {
    const int step = (one >> shift & 31) - (other >> shift & 31);
    sum += step * step;
  }
  return sum;
}

// A tile has one palette row, so the ground behind the object takes the nearest colors of the object's row.
static uint8 NearestIn(int row, uint16 color) {
  int best = 0, least = Apart(color, main_palette_buffer[0]);
  for (int i = 1; i < kColorsInRow; i++) {
    const int apart = Apart(color, main_palette_buffer[row * kColorsInRow + i]);
    if (apart < least) best = i, least = apart;
  }
  return (uint8)best;
}

void SeamLaid_Compose(int laid, const uint16 *pictures, uint8 *out) {
  const uint16 object = s_laid[laid].word, ground = s_laid[laid].ground;
  const int row = (object & kPaletteMask) >> kPaletteShift, ground_row = (ground & kPaletteMask) >> kPaletteShift;
  for (int i = 0; i < kCorrected_Pixels; i++) {
    const int x = i % kCorrected_Side, y = i / kCorrected_Side;
    out[i] = CorrectedTiles_Pixel(pictures, object, x, y);
    if (out[i] != 0) continue;
    const uint8 behind = CorrectedTiles_Pixel(pictures, ground, x, y);
    const uint16 color = behind != 0 ? main_palette_buffer[ground_row * kColorsInRow + behind] : main_palette_buffer[0];
    out[i] = NearestIn(row, color) | kCorrected_Behind;
  }
}
