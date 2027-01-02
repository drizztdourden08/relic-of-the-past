/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "animated_bush.h"
#include "corrected_tiles.h"

enum {
  kSide = 16,
  kMirrorX = 0x4000,
  kRowOfTiles = 0x10,
  kTouchAcross = 18,
  kTouchDown = 17,
  kTouchBehind = -4,
  kTicksAPose = 8,
  kTicksATouch = 4,
  // The steps of the eight bit clock, and how many a leaf stays out.
  kSteps = 32,
  kStepsOut = 2,
  kLastTurn = 6,
  kUsualWind = 3,
  kFirstStep = 14,
  kLeafReach = 2,
  // A pixel of the dark line between the leaves, the same in both bushes.
  kLineX = 2,
  kLineY = 3,
  // A pixel of a leaf's own color.
  kGreenX = 5,
  kGreenY = 2,
};

typedef struct Leaf {
  uint8 x, y;
  int8 across, down;
  // When a breeze from the left reaches it.
  uint8 turn;
} Leaf;

static const Leaf kLeaves[] = {
  {4, 2, -1, -1, 1},
  {11, 2, 1, -1, 5},
  {3, 5, -1, 0, 0},
  {12, 5, 1, 0, 6},
  {8, 5, 0, -1, 3},
  {3, 9, -1, 1, 1},
  {12, 9, 1, 1, 5},
  {8, 11, 0, 1, 4},
  {4, 13, -1, 1, 2},
  {12, 13, 1, 1, 4},
};

static int s_wind = kUsualWind;

EMSCRIPTEN_KEEPALIVE
void WasmSetBushWind(int strength) { s_wind = strength; }

// Each listed tile word occurs only in its bush block of the supplied light or dark overworld tileset.
int BushQuarter(uint16 word) {
  const uint16 tile = word & ~kMirrorX;
  if (tile == 0x1980 || tile == 0x0d83) return (word >> 14) & 1;
  if (tile == 0x1990 || tile == 0x0d93) return 2 + ((word >> 14) & 1);
  return -1;
}

static int LeafAt(int x, int y) {
  static uint8 s_leaf[kSide * kSide];
  static bool s_is_known;
  for (int at = 0; !s_is_known && at < kSide * kSide; at++) {
    int nearest = 1 << 16;
    for (int i = 0; i < countof(kLeaves); i++) {
      const int across = at % kSide - kLeaves[i].x, down = at / kSide - kLeaves[i].y, far = across * across + down * down;
      if (far < nearest) nearest = far, s_leaf[at] = (uint8)i;
    }
  }
  s_is_known = true;
  return s_leaf[y * kSide + x];
}

static bool LeafShift(int pose, int leaf, int *across, int *down) {
  const Leaf *at = &kLeaves[leaf];
  *across = at->across;
  *down = at->down;
  if (pose < kBush_WindPoses) return pose >= at->turn && pose < at->turn + kStepsOut;
  const int touch = pose - kBush_WindPoses, way = touch >> 1;
  if (((leaf + touch) & 1) == 0) return true;
  *across = way == 0 ? 1 : way == 1 ? -1
                                    : 0;
  *down = way == 2 ? 1 : way == 3 ? -1
                                  : 0;
  return true;
}

// How often a breeze goes through in the 256 ticks of the clock.
static int BreezesIn(int wind) { return wind < 2 ? 1 : wind < 5 ? 2
                                                                : 4; }

int BushTouchPose(int direction, int half) {
  const int way = direction & 1 ? 0 : direction & 2 ? 1
                                  : direction & 4   ? 2
                                                    : 3;
  return kBush_WindPoses + way * 2 + (half & 1);
}

int BushPose(int x, int y, int dx, int dy, int direction, int tick) {
  const int horizontal = (direction & 1) - ((direction >> 1) & 1);
  const int vertical = ((direction >> 2) & 1) - ((direction >> 3) & 1);
  const bool is_near = abs(dx) <= kTouchAcross && abs(dy) <= kTouchDown;
  if ((horizontal || vertical) && is_near && dx * horizontal + dy * vertical >= kTouchBehind) {
    return BushTouchPose(direction, tick / kTicksATouch);
  }
  const int first = kFirstStep + x / 2 * 7 + y / 2 * 13, step = (tick / kTicksAPose + first) % (kSteps / BreezesIn(s_wind));
  return step <= kLastTurn + 1 ? step : kBush_Still;
}

bool BushPoseMoves(int pose, int quarter) {
  int across, down;
  if (pose >= kBush_WindPoses) return true;
  for (int i = 0; i < countof(kLeaves); i++) {
    const bool is_reached = abs(kLeaves[i].x - (quarter & 1) * 8 - 4) <= 6 && abs(kLeaves[i].y - (quarter >> 1) * 8 - 4) <= 6;
    if (is_reached && LeafShift(pose, i, &across, &down)) return true;
  }
  return false;
}

BushArt BushGroundArt(const uint16 *pictures, uint16 word) {
  // The lower half has the tiles that stand one row further in the tile memory, and the right half is the left mirrored.
  const uint16 upper = (word & ~kMirrorX) - (BushQuarter(word) >= 2 ? kRowOfTiles : 0), lower = upper + kRowOfTiles;
  return (BushArt){pictures, {upper, upper | kMirrorX, lower, lower | kMirrorX}};
}

static uint8 PixelOf(const BushArt *art, int x, int y) {
  return CorrectedTiles_Pixel(art->pictures, art->words[(y >> 3) * 2 + (x >> 3)], x & 7, y & 7);
}

// Whether the leaf itself is at (x, y): inside the bush's dark line, and not on it. Its light spots can be see-through.
static bool IsLeafPixel(const BushArt *art, int leaf, int x, int y, uint8 line) {
  if (x < 0 || y < 0 || x >= kSide || y >= kSide || LeafAt(x, y) != leaf) return false;
  if (abs(x - kLeaves[leaf].x) > kLeafReach || abs(y - kLeaves[leaf].y) > kLeafReach) return false;
  if (PixelOf(art, x, y) == line) return false;
  const int step = x < kSide / 2 ? -1 : 1;
  for (int side = x + step; side >= 0 && side < kSide; side += step)
    if (PixelOf(art, side, y) == line) return true;
  return false;
}

void BushPixels(const BushArt *art, int quarter, int pose, uint8 *out) {
  const uint8 line = PixelOf(art, kLineX, kLineY), green = PixelOf(art, kGreenX, kGreenY);
  for (int i = 0; i < kCorrected_Pixels; i++) {
    const int x = (quarter & 1) * 8 + i % 8, y = (quarter >> 1) * 8 + i / 8, leaf = LeafAt(x, y);
    int across, down;
    out[i] = PixelOf(art, x, y);
    if (!LeafShift(pose, leaf, &across, &down)) continue;
    const bool is_leaf = IsLeafPixel(art, leaf, x, y, line);
    if (!is_leaf && out[i] != line) continue;
    if (IsLeafPixel(art, leaf, x - across, y - down, line)) out[i] = PixelOf(art, x - across, y - down);
    else if (is_leaf) out[i] = green;
  }
}
