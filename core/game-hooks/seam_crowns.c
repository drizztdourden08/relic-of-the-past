/* @layer core-game-hooks @kind native */
#include "seam_crowns.h"

enum { kWidth = 6,
       kFlip = 0x4000,
       kTree = 0x3000 };

// Offsets in map8 tiles along the southern tree line. The three tunnel mouths keep their original roofs.
static const uint8 kDepth[] = {1, 0, 0, 0, 2, 0, 1, 0, 0, 2, 0, 0, 1, 0, 2, 0, 0, 2, 0, 0, 1, 0};
static const uint8 kFace[][3] = {
  {0x3c, 0x3d, 0x3e},
  {0x00, 0x01, 0x02},
  {0x10, 0x11, 0x12},
  {0x20, 0x21, 0x22},
  {0x30, 0x31, 0x32},
  {0x03, 0x04, 0x05},
};
static const uint8 kSide[] = {0, 0x0e, 0x0f, 0x1f, 0x2f, 0x3f};

static void Over(SeamLayers *layers, uint16 word) {
  if (layers->ground) layers->middle = layers->word;
  else layers->ground = layers->word;
  layers->word = word;
}

static void Face(SeamLayers *layers, int row, int col) {
  if (row < 0 || row >= 6) return;
  const uint16 word = (kTree | kFace[row][col < 3 ? col : 5 - col]) | (col < 3 ? 0 : kFlip);
  if (row == 0) Over(layers, word);
  else *layers = (SeamLayers){word, 0, 0}; // the middle six tiles are opaque below the top
}

static void Side(SeamLayers *layers, int row, int col) {
  if (row > 0 && row < 6) Over(layers, kTree | kSide[row] | (col == 0 ? kFlip : 0));
}

bool SeamCrowns_At(int x, int row, uint16 before, SeamLayers *out) {
  const int crown = x / kWidth, col = x % kWidth, depth = kDepth[crown];
  int other = depth;
  if (col == 0 && x > 0) other = kDepth[crown - 1];
  if (col == kWidth - 1 && x + 1 < 128) other = kDepth[crown + 1];
  if (!depth && !other) return false;
  *out = (SeamLayers){before, 0, 0};
  if (other < depth) Side(out, row - other, col);
  Face(out, row - depth, col);
  if (other > depth) Side(out, row - other, col);
  if (row == 6) {
    // The next row of trees stands in front. Its stock top includes the old backdrop;
    // use the equivalent transparent source tile above the repositioned foliage.
    const int number = before & 0x3ff;
    if (number < 0x13 || number > 0x15 || out->word == before) return false;
    Over(out, before + (0x3c - 0x13));
  }
  return true;
}
