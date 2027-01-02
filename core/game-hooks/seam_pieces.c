/* @layer core-game-hooks @kind native */
// Which cells of an area show another word so that its picture goes on over the border (seam_pieces.h).
#include "game_hooks_internal.h"
#include "corrected_tiles.h"
#include "fluid/fluid_world.h"
#include "seam_corner.h"
#include "seam_crowns.h"
#include "seam_moat.h"
#include "seam_pieces.h"
#include "seam_pieces_table.h"

enum {
  kNumberMask = 0x3ff,
  kPaletteMask = 0x1c00,
  kPaletteShift = 10,
  kColorsInRow = 16,
  kAreaPyramid = 0x5b,
  kAreaLostWoods = 0x00,
  kAreaSkullWoods = 0x40,
  kCliffGround = 7,
  kCrown_Rows = 4,
  kCrown_Width = 6,
  // The trees of the Skull Woods whose feet stand in the area below have the palette row of that area.
  kTree_Rows = 6,
  kTree_NeighborPalette = 0x1000,
  kTree_FirstRow = 112,
};

static SeamCell s_cells[kSeam_MaxCells];
static int s_cell_count;
static SeamLayers s_laid[kSeam_MaxLaid];
static int s_laid_count;

// The bird shows several areas at once too, also with the borders left as they are for walking.
bool SeamPieces_On(void) { return Fluid_On(kFluid_Land | kFluid_Bird) && !player_is_indoors; }

static void Add(int cell, uint16 was, uint16 word, int laid) {
  if (s_cell_count < kSeam_MaxCells) s_cells[s_cell_count++] = (SeamCell){(uint16)cell, was, word, (int16)laid};
}

static int LaidLayers(SeamLayers layers) {
  for (int i = 0; i < s_laid_count; i++)
    if (s_laid[i].word == layers.word && s_laid[i].ground == layers.ground && s_laid[i].middle == layers.middle) return i;
  if (s_laid_count == kSeam_MaxLaid) return -1;
  s_laid[s_laid_count] = layers;
  return s_laid_count++;
}

static int LaidFor(const SeamPiece *piece) {
  return LaidLayers((SeamLayers){piece->word, piece->ground, 0});
}

static void FindPieces(const SeamArea *area, const uint16 *map, int across, int down) {
  for (int i = 0; i < area->count; i++) {
    const SeamPiece *piece = &area->pieces[i];
    const int x = piece->cell % kSeam_Side, y = piece->cell / kSeam_Side;
    if (x >= across || y >= down || map[y * across + x] != piece->was) continue;
    Add(piece->cell, piece->was, piece->word, piece->ground != 0 ? LaidFor(piece) : -1);
  }
}

static bool IsTaken(int cell) {
  for (int i = 0; i < s_cell_count; i++)
    if (s_cells[i].cell == cell) return true;
  return false;
}

static void FindRuns(const SeamArea *area, const uint16 *map, int across, int down) {
  for (int i = 0; i < area->run_count; i++) {
    const SeamRun *run = &area->runs[i];
    const int x0 = run->cell % kSeam_Side, y0 = run->cell / kSeam_Side;
    for (int k = 0; k < run->count; k++) {
      const int x = run->is_down ? x0 : x0 + k, y = run->is_down ? y0 + k : y0;
      if (x >= across || y >= down) break;
      Add(y * kSeam_Side + x, map[y * across + x], (run->is_down ? y : x) & 1 ? run->odd : run->even, -1);
    }
  }
}

static void FindMoat(const uint16 *map, int across, int down) {
  if (across < kSeam_Side || down < kSeamMoat_Rows + 2) return;
  const uint16 backdrop = map[kSeam_Side / 2];
  for (int cell = 0; cell < kSeamMoat_Rows * kSeam_Side; cell++) {
    const int x = cell % kSeam_Side, y = cell / kSeam_Side;
    const uint16 word = SeamMoat_Word(map, across, x, y);
    if (word != 0 && map[y * across + x] == backdrop) Add(cell, backdrop, word, -1);
  }
}

static void FindCorners(int area, const uint16 *map, int across, int down) {
  for (int cell = 0; SeamCorner_Has(area) && cell < across * down; cell++) {
    const uint16 word = SeamCorner_Word(area, map[cell], cell % across, cell / across);
    if (word != 0) Add(cell / across * kSeam_Side + cell % across, map[cell], word, -1);
  }
}

static void FindCrowns(const uint16 *map, int across, int down) {
  static const uint16 kCrown[kCrown_Rows][kCrown_Width] = {
    {0x3013, 0x3014, 0x3015, 0x7015, 0x7014, 0x7013},
    {0x3000, 0x3001, 0x3002, 0x7002, 0x7001, 0x7000},
    {0x3010, 0x3011, 0x3012, 0x7012, 0x7011, 0x7010},
    {0x3020, 0x3021, 0x3022, 0x7022, 0x7021, 0x7020},
  };
  if (across < kSeam_Side || down < kSeam_Side) return;
  for (int i = 0; i < kCrown_Rows * kSeam_Side; i++) {
    const int x = i % kSeam_Side, y = kSeam_Side - kCrown_Rows + i / kSeam_Side, cell = y * kSeam_Side + x;
    if (IsTaken(cell)) continue;
    const int row = i / kSeam_Side;
    const uint16 before = map[y * across + x];
    // The walkable tunnel mouth starts below this row of joined crowns.
    const uint16 word = kCrown[row][x % kCrown_Width];
    if (row == 0) {
      // The original top tiles include a backdrop. Lay their transparent silhouettes over
      // the actual last row of forest so the treetops behind them continue to the outline.
      const uint16 crown = (uint16)(word + (0x3c - 0x13));
      const SeamPiece piece = {(uint16)cell, before, crown, before};
      const int laid = LaidFor(&piece);
      Add(cell, before, laid >= 0 ? crown : word, laid);
    } else {
      Add(cell, before, word, -1);
    }
  }
}

static void FindStaggeredCrowns(int area, const uint16 *map, int across, int down) {
  const bool woods = area == kAreaLostWoods;
  const int first = woods ? kSeam_Side - kCrown_Rows : 0;
  const int width = woods ? kSeam_Side : kSeam_Side / 2;
  const int end = first + (woods ? kCrown_Rows : 3);
  const int left = area == 0x11 ? width : 0;
  if (across < width || down < end) return;
  for (int y = first; y < end; y++) {
    for (int x = 0; x < width; x++) {
      const int cell = y * kSeam_Side + x;
      const uint16 was = map[y * across + x];
      SeamLayers layers;
      if (!SeamCrowns_At(left + x, woods ? y - first : y + kCrown_Rows, was, &layers) || IsTaken(cell)) continue;
      Add(cell, was, layers.word, layers.ground ? LaidLayers(layers) : -1);
    }
  }
}

// The row of a tree a tile belongs to, from the top of its crown, or -1.
static int TreeRowOf(uint16 word) {
  static const uint8 kNumbers[kTree_Rows][6] = {
    {0x3c, 0x3d, 0x3e, 0x13, 0x14, 0x15},
    {0x00, 0x01, 0x02, 0x0e, 0x0e, 0x0e},
    {0x10, 0x11, 0x12, 0x0f, 0x0f, 0x0f},
    {0x20, 0x21, 0x22, 0x1f, 0x1f, 0x1f},
    {0x30, 0x31, 0x32, 0x2f, 0x2f, 0x2f},
    {0x03, 0x04, 0x05, 0x3f, 0x3f, 0x3f},
  };
  const int number = word & kNumberMask;
  for (int row = 0; row < kTree_Rows; row++)
    for (int i = 0; i < 6; i++)
      if (kNumbers[row][i] == number) return row;
  return -1;
}

static void FindLastTrees(const uint16 *map, int across, int down) {
  if (across < kSeam_Side || down < kSeam_Side) return;
  for (int x = 0; x < kSeam_Side; x++) {
    int before = kTree_Rows;
    for (int y = kSeam_Side - 1; y > kTree_FirstRow; y--) {
      const uint16 word = map[y * across + x];
      const int row = TreeRowOf(word), cell = y * kSeam_Side + x;
      if (row < 0 || row >= before) break;
      if (!IsTaken(cell)) Add(cell, word, (uint16)((word & ~kPaletteMask) | kTree_NeighborPalette), -1);
      before = row;
    }
  }
}

int SeamPieces_Find(int area, const uint16 *map, int across, int down, const SeamCell **cells) {
  s_cell_count = s_laid_count = 0;
  *cells = s_cells;
  if (!SeamPieces_On()) return 0;
  for (size_t i = 0; i < countof(kSeamAreas); i++)
    if (kSeamAreas[i].area == area) {
      FindPieces(&kSeamAreas[i], map, across, down);
      FindRuns(&kSeamAreas[i], map, across, down);
    }
  FindCorners(area, map, across, down);
  if (area == kAreaPyramid) FindMoat(map, across, down);
  if (area == kAreaLostWoods || area == 0x10 || area == 0x11) FindStaggeredCrowns(area, map, across, down);
  if (area == kAreaLostWoods || area == kAreaSkullWoods) FindCrowns(map, across, down);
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
    if ((s_laid[i].word & kNumberMask) == number || (s_laid[i].ground & kNumberMask) == number || (s_laid[i].middle && (s_laid[i].middle & kNumberMask) == number)) return true;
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

// The edge of a cliff with the ground before it: 0x5b, 0x5c, 0x5d and 0x79 have the ground above, 0x69 below.
static bool IsCliffEdge(int number) { return (number >= 0x5b && number <= 0x5d) || number == 0x79 || number == 0x69; }

// That ground is open where another cliff comes down to the edge, and the cliff is seen up to it.
static bool IsBeforeEdge(const uint16 *pictures, uint16 object, int x, int y) {
  const int step = (object & kNumberMask) == 0x69 ? 1 : -1;
  for (; y >= 0 && y < kCorrected_Side; y += step)
    if (CorrectedTiles_Pixel(pictures, object, x, y) != kCliffGround) return false;
  return true;
}

void SeamLaid_Compose(int laid, const uint16 *pictures, uint8 *out) {
  const uint16 object = s_laid[laid].word, ground = s_laid[laid].ground;
  const int row = (object & kPaletteMask) >> kPaletteShift, ground_row = (ground & kPaletteMask) >> kPaletteShift;
  const bool is_edge = IsCliffEdge(object & kNumberMask) && row == ground_row;
  for (int i = 0; i < kCorrected_Pixels; i++) {
    const int x = i % kCorrected_Side, y = i / kCorrected_Side;
    out[i] = CorrectedTiles_Pixel(pictures, object, x, y);
    if (is_edge && IsBeforeEdge(pictures, object, x, y)) {
      out[i] = CorrectedTiles_Pixel(pictures, ground, x, y);
      continue;
    }
    if (out[i] == 0 && s_laid[laid].middle)
      out[i] = CorrectedTiles_Pixel(pictures, s_laid[laid].middle, x, y);
    if (out[i] != 0) continue;
    const uint8 behind = CorrectedTiles_Pixel(pictures, ground, x, y);
    const uint16 color = behind != 0 ? main_palette_buffer[ground_row * kColorsInRow + behind] : main_palette_buffer[0];
    // A neighboring crown shares this palette. Keep its precise foliage colors and
    // keep it out of the terrain classifier, which replaces marked backdrop pixels.
    if ((ground & kNumberMask) < 0x40 && row == ground_row)
      out[i] = behind;
    else
      out[i] = NearestIn(row, color) | kCorrected_Behind;
  }
}
