/* @layer core-game-hooks @kind native */
// Which tile is wrong, and how the right one is laid together (corrected_tiles.h).
#include "game_hooks_internal.h"
#include "corrected_tiles.h"
#include "corrected_tiles_table.h"
#include "seam_pieces.h"
#include "animated_bush.h"
#include "shown_area.h"

enum {
  kNumberMask = 0x3ff,
  kMirrorX = 0x4000,
  kMirrorY = 0x8000,
  // The tiles of the trees come first in the tile memory, then two of the cliff's edge with a root on them.
  kTreeTiles = 0x40,
  kEdgeWithShade = 0x88,
  kEdgeWithRoot = 0x89,
  // The two tiles where the shade of a slanted cliff ends in a straight line.
  kShade = 0xbf,
  kShadeAtFoot = 0x56,
  kRoot_First = 0x28,
  kRoot_Last = 0x2a,
  // Color numbers. In a tree's palette row the last one is the shade below the tree.
  kColor_TreeShade = 15,
  kColor_Fringe = 5,
  kColor_Grass = 6,
  kColor_Edge = 7,
  kColor_EdgeInTree = 6,
  kColor_FringeInDarkTree = 13,
  // The two scalloped lines of the fringe tile, below its open grass.
  kFringe_FirstLine = 3,
  kFringe_Lines = 2,
  kDarkWorld = 0x40,
};

_Static_assert(countof(kCorrectedRows) == kCorrected_Rows, "the table and its count");
_Static_assert(kCorrected_Bush == kCorrected_Rows + kSeam_MaxLaid, "the rows of the table and of the borders");

// A color of the cliff in the palette row of the trees. The grass is the open backdrop in both, and the fringe of the
// grass has the green of the tree's shade, or in the Dark World a color of its own.
static uint8 InTree(uint8 ground) {
  if (ground == kColor_Fringe) return BYTE(overworld_screen_index) & kDarkWorld ? kColor_FringeInDarkTree : kColor_TreeShade;
  if (ground == kColor_Edge) return kColor_EdgeInTree;
  return ground > kColor_Fringe ? 0 : ground;
}

// For the host, which reaches the posts of a house door down to the threshold where it draws the light of a room.
EMSCRIPTEN_KEEPALIVE
int WasmCorrectsSprites(void) { return (enhanced_features2 & kFeatures2_EnvironmentSprites) != 0; }

static unsigned s_sprite_parts = 15;
EMSCRIPTEN_KEEPALIVE
void WasmSetEnvironmentSpriteParts(int mask) { s_sprite_parts = (unsigned)mask & 31; }
EMSCRIPTEN_KEEPALIVE
int WasmEnvironmentSpriteParts(void) { return WasmCorrectsSprites() ? s_sprite_parts : 0; }

bool CorrectedTiles_On(void) { return WasmCorrectsSprites() && !player_is_indoors && ShownArea() >= 0; }

bool CorrectedTiles_MayBeWrong(uint16 word) {
  const int number = word & kNumberMask;
  return ((s_sprite_parts & 16) && BushQuarter(word) >= 0) || number < kTreeTiles || number == kEdgeWithShade || number == kEdgeWithRoot || number == kShade || number == kShadeAtFoot;
}

static uint16 NeighborOf(uint16 word, int side, const TilesAround *around) {
  if (side == kAbove) return around->above;
  if (side == kBelow) return around->below;
  if (side == kLeft) return around->left;
  if (side == kRight) return around->right;
  return word & kMirrorX ? around->right : around->left;
}

int CorrectedTiles_Find(uint16 word, const TilesAround *around) {
  if (s_sprite_parts & 16) {
    int quarter = BushQuarter(word);
    if (quarter >= 0) return kCorrected_Bush + quarter;
  }
  for (int i = 0; i < kCorrected_Rows; i++) {
    const CorrectedRow *row = &kCorrectedRows[i];
    if (row->word != word || NeighborOf(word, row->side, around) != row->neighbor) continue;
    const int number = word & kNumberMask;
    const int part = row->side == kLeft || row->side == kRight ? 4 :
      (number >= kRoot_First && number <= kRoot_Last) || number == kEdgeWithRoot || number == kEdgeWithShade ? 2 : 1;
    if (s_sprite_parts & part) return i;
  }
  return -1;
}

uint16 CorrectedTiles_Word(int row) {
  if (row >= kCorrected_Bush) return 0x0c00;
  return row < kCorrected_Rows ? kCorrectedRows[row].object : SeamLaid_Word(row - kCorrected_Rows); }

bool CorrectedTiles_IsWhole(int row) { return row < kCorrected_Rows && kCorrectedRows[row].ground == 0; }

bool CorrectedTiles_IsSource(int number) {
  for (int i = 0; i < kCorrected_Rows; i++)
    if ((kCorrectedRows[i].object & kNumberMask) == number || (kCorrectedRows[i].ground & kNumberMask) == number) return true;
  return SeamLaid_IsSource(number);
}

uint8 CorrectedTiles_Pixel(const uint16 *pictures, uint16 word, int x, int y) {
  const uint16 *tile = pictures + (word & kNumberMask) * kCorrected_TileWords;
  const int bit = word & kMirrorX ? x : 7 - x, line = word & kMirrorY ? 7 - y : y;
  const uint16 low = tile[line], high = tile[line + 8];
  return (low >> bit & 1) | (low >> (bit + 8) & 1) << 1 | (high >> bit & 1) << 2 | (high >> (bit + 8) & 1) << 3;
}

static uint8 LowestColor(const uint8 *pixels) {
  uint8 lowest = 15;
  for (int i = 0; i < kCorrected_Pixels; i++)
    if (pixels[i] != 0 && pixels[i] < lowest) lowest = pixels[i];
  return lowest;
}

// The tip of a root on the cliff's edge: all from its dark outline inwards is the root, the rest is the edge.
static void LayRootTip(const CorrectedRow *row, const uint16 *pictures, uint8 *out) {
  const uint8 outline = LowestColor(out);
  const bool mirrored = (row->object & kMirrorX) != 0;
  for (int y = 0; y < kCorrected_Side; y++) {
    bool is_root = false;
    for (int step = 0; step < kCorrected_Side; step++) {
      const int x = mirrored ? kCorrected_Side - 1 - step : step;
      uint8 *pixel = &out[y * kCorrected_Side + x];
      is_root |= *pixel == outline;
      if (!is_root) *pixel = CorrectedTiles_Pixel(pictures, row->ground, x, y) | kCorrected_Behind;
    }
  }
}

static void LayOnGround(const CorrectedRow *row, const uint16 *pictures, uint8 *out) {
  const int number = row->object & kNumberMask;
  const bool has_shade = number >= kRoot_First && number <= kRoot_Last;
  for (int i = 0; i < kCorrected_Pixels; i++) {
    const uint8 ground = CorrectedTiles_Pixel(pictures, row->ground, i % kCorrected_Side, i / kCorrected_Side) & 7;
    if (out[i] == 0) out[i] = InTree(ground) | kCorrected_Behind;
    else if (has_shade && out[i] == kColor_TreeShade && ground == kColor_Edge) out[i] = kColor_EdgeInTree | kCorrected_Behind;
  }
}

// The straight end of the shade gets the scallops of the fringe, turned upright.
static void ScallopShade(const CorrectedRow *row, const uint16 *pictures, uint8 *out) {
  for (int line = 0; line < kFringe_Lines; line++) {
    const int x = row->side == kLeft ? line : kCorrected_Side - 1 - line;
    for (int y = 0; y < kCorrected_Side; y++) {
      uint8 *pixel = &out[y * kCorrected_Side + x];
      const bool is_open = CorrectedTiles_Pixel(pictures, row->ground, y, kFringe_FirstLine + line) != kColor_Fringe;
      if (is_open && *pixel == kColor_Fringe) *pixel = kColor_Grass;
    }
  }
}

void CorrectedTiles_Compose(int index, const uint16 *pictures, uint8 *out) {
  if (index >= kCorrected_Bush) {
    BushPixels(index - kCorrected_Bush, 0, false, out);
    return;
  }
  if (index >= kCorrected_Rows) {
    SeamLaid_Compose(index - kCorrected_Rows, pictures, out);
    return;
  }
  const CorrectedRow *row = &kCorrectedRows[index];
  for (int i = 0; i < kCorrected_Pixels; i++)
    out[i] = CorrectedTiles_Pixel(pictures, row->object, i % kCorrected_Side, i / kCorrected_Side);
  if (row->ground == 0) return;
  if (row->side == kLeft || row->side == kRight) ScallopShade(row, pictures, out);
  else if ((row->object & kNumberMask) == kEdgeWithRoot) LayRootTip(row, pictures, out);
  else LayOnGround(row, pictures, out);
}
