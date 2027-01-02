/* @layer core-game-hooks @kind native */
// The high ground of Death Mountain runs up to the border of its area, and the rock that goes down from it stands in the
// next one. The game draws no edge there. Here the ground gets the rim it has on its other side, and the steps of the
// rock below it turn into the upright rock through a corner, the way the game turns them on the left of the same hill.
#include "game_hooks_internal.h"
#include "seam_corner.h"

enum {
  kWorldMask = 0x3f,
  kNumberMask = 0x3ff,
  kPaletteMask = 0xfc00,
  kRockPalette = 0x0800,
  kSlants = 4,
  kNone = 0,
  kPlainNumber = 0xba,
  kAreaHill = 0x05,
  kAreaFalls = 0x0f,
  kHill_LastColumn = 127,
  kHill_CornerRow = 98,
  kHill_SlantRow = 100,
  kHill_FootRow = 112,
  // Below the hill the rock sinks into the dark. At the border it stays lit, like the rock it runs into.
  kHill_DarkColumn = 120,
  kHill_DarkRow = 117,
  kHill_LedgeRow = 126,
  kHill_FirstDark = 0x148,
  // The rock left of the river: where its corner begins and how many columns of it lie before the bank.
  kFalls_RockColumns = 13,
  kFalls_FirstRow = 32,
  kFalls_CornerRow = 34,
};

// A column of an area that gets an edge: the rim of the high ground, only where that ground is, or the foot of a rock.
typedef struct SeamRim {
  uint8 area, x, first, end;
  bool is_foot;
} SeamRim;

static const SeamRim kRims[] = {
  {0x02, 63, 40, 64, false},
  {0x0a, 63, 0, 12, false},
  {0x05, 127, 86, 98, false},
  {0x03, 0, 106, 128, true},
};
static const uint16 kRimWords[2][2] = {{0xc84e, 0x484e}, {0x4866, 0x4876}};

static const uint16 kSlant[kSlants][kSlants] = {
  {0x0862, 0x0873, 0x0842, 0x0853},
  {0x0872, 0x0843, 0x0852, 0x0863},
  {0x0842, 0x0853, 0x0862, 0x0873},
  {0x0852, 0x0863, 0x0872, 0x0843},
};
static const uint16 kUpright[2][2] = {{0x0864, 0x0865}, {0x0874, 0x0875}};
static const uint16 kTurn[2] = {0x0848, 0x0858};
static const uint16 kRimCorner[2][2] = {{0x4879, 0x485b}, {0x485b, 0x0843}};

static uint16 RimWord(int area, uint16 was, int x, int y) {
  for (size_t i = 0; i < countof(kRims); i++) {
    const SeamRim *rim = &kRims[i];
    if (rim->area != area || rim->x != x || y < rim->first || y >= rim->end) continue;
    if (rim->is_foot || (was & kNumberMask) == kPlainNumber) return kRimWords[rim->is_foot][y & 1];
  }
  return kNone;
}

static bool IsDark(uint16 was, int x, int y) {
  return x >= kHill_DarkColumn && y >= kHill_DarkRow && y < kHill_LedgeRow && (was & kNumberMask) >= kHill_FirstDark;
}

static uint16 HillWord(uint16 was, int x, int y) {
  const int column = x - (kHill_LastColumn - 1);
  if (IsDark(was, x, y)) return kSlant[y % kSlants][x % kSlants];
  if (column < 0 || y < kHill_CornerRow || y >= kHill_FootRow) return kNone;
  return y < kHill_SlantRow ? kRimCorner[y - kHill_CornerRow][column] : kSlant[y % kSlants][x % kSlants];
}

static bool IsRock(uint16 word) {
  const int number = word & kNumberMask;
  return (word & kPaletteMask) == kRockPalette && number >= 0x42 && number < 0x76;
}

// The upright rock above, the slanted one below, and between them the turn, two columns further to the right every two rows.
static uint16 FallsWord(uint16 was, int x, int y) {
  if (x >= kFalls_RockColumns || y < kFalls_FirstRow || !IsRock(was)) return kNone;
  const int turn = y - kFalls_CornerRow;
  if (x < turn) return kSlant[y % kSlants][x % kSlants];
  return x == turn ? kTurn[turn & 1] : kUpright[y & 1][x & 1];
}

bool SeamCorner_Has(int area) {
  const int land = area & kWorldMask;
  for (size_t i = 0; i < countof(kRims); i++)
    if (kRims[i].area == land) return true;
  return land == kAreaFalls;
}

uint16 SeamCorner_Word(int area, uint16 was, int x, int y) {
  const int land = area & kWorldMask;
  const uint16 rim = RimWord(land, was, x, y);
  if (rim != kNone) return rim;
  if (land == kAreaHill) return HillWord(was, x, y);
  return land == kAreaFalls ? FallsWord(was, x, y) : kNone;
}
