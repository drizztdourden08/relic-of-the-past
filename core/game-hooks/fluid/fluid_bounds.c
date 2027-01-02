/* @layer core-game-hooks @kind native */
// How far the view may follow the player. Some areas must not be seen from others. What is hidden is not a matter of
// the area he stands in but of his place: near a border to an area that hides more, or less, the land is shown a
// little further with every step he takes away from it. So a limit never begins or ends between two pictures, and
// the view moves at most twice as fast as he does.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kCells = 9,
       kOwn = 4,
       kPerStep = 2,
       kFar = 1 << 20,
       kBaseWidth = 256,
       kBaseHeight = 224,
       kRim = 16,
       kTrailNorth = 0x28,
       kDesert = 0x30,
       kTrailEnd = 72 };

// The mountain hides the land at its foot. From the land below the mountain may be seen.
static const uint8 kHidesOneWay[][2] = {{0x03, 0x02}, {0x03, 0x0a}};

typedef struct {
  int x, y;                // where he stands in his screen of 512 pixels
  int world_x;
  int head[kCells];        // the areas of that screen and the eight around it, row by row
  int way[kCells];         // how far he is from each of them
  int shown[kCells];       // how many pixels of each may be seen
  int half;                // the most the view reaches past him by itself. Twice as much is as good as all
  int left, top, right, bottom;
} Bounds;

static bool HidesOneWay(int from, int to) {
  for (int i = 0; i < (int)countof(kHidesOneWay); i++)
    if (kHidesOneWay[i][0] == from && kHidesOneWay[i][1] == to) return true;
  return false;
}

static bool Hides(int from, int to) { return to < 0 || !Fluid_BorderIsOpen(from, to) || HidesOneWay(from, to); }
static bool Joins(int from, int to) { return from >= 0 && to >= 0 && !Hides(from, to) && !Hides(to, from); }

// The corner screens are reached through one of the two beside them.
static bool IsReached(const Bounds *b, int cell) {
  const int own = b->head[kOwn], to = b->head[cell];
  if (cell & 1 || !Joins(own, to)) return Joins(own, to);
  const int beside = cell % 3 ? 5 : 3, over = cell / 3 ? 7 : 1;
  return (Joins(own, b->head[beside]) && Joins(b->head[beside], to)) || (Joins(own, b->head[over]) && Joins(b->head[over], to));
}

static int WayToHead(const Bounds *b, int head) {
  int way = kFar;
  for (int i = 0; i < kCells; i++)
    if (b->head[i] == head) way = IntMin(way, b->way[i]);
  return way;
}

// The desert is seen from the north path only on the trail that joins the two.
static int ShownOnTrail(const Bounds *b, int head, int shown) {
  const int own = b->head[kOwn];
  const bool is_pair = (own == kTrailNorth && head == kDesert) || (own == kDesert && head == kTrailNorth);
  if (!is_pair || savegame_is_darkworld) return shown;
  return IntMin(shown, IntMax(0, b->half - IntMax(0, b->world_x - kTrailEnd)));
}

static int ShownOf(const Bounds *b, int cell) {
  const int own = b->head[kOwn], head = b->head[cell], whole = 2 * b->half;
  if (head == own) return whole;
  int hidden_at = Hides(own, head) ? 0 : kFar;
  for (int i = 0; i < kCells; i++)
    if (b->head[i] != head && i != kOwn && IsReached(b, i) && Hides(b->head[i], head)) hidden_at = IntMin(hidden_at, b->way[i]);
  int shown = hidden_at == kFar ? whole : IntMin(whole, hidden_at * kPerStep);
  const int way = hidden_at ? WayToHead(b, head) : kFar;
  // He is closer to the land itself than to the place it is hidden from: he is about to enter it.
  if (head >= 0 && way < hidden_at && hidden_at != kFar) shown = IntMin(whole, shown + b->half * (hidden_at - way) / hidden_at);
  return ShownOnTrail(b, head, shown);
}

static void LookAround(Bounds *b, int feet_x, int feet_y) {
  const int x0 = feet_x & ~(kFluid_AreaPixels - 1), y0 = feet_y & ~(kFluid_AreaPixels - 1);
  b->x = feet_x - x0, b->y = feet_y - y0, b->world_x = feet_x;
  const int across[3] = {b->x, 0, kFluid_AreaPixels - b->x}, down[3] = {b->y, 0, kFluid_AreaPixels - b->y};
  for (int i = 0; i < kCells; i++) {
    const int middle = kFluid_AreaPixels / 2;
    b->head[i] = Fluid_AreaAt(x0 + (i % 3 - 1) * kFluid_AreaPixels + middle, y0 + (i / 3 - 1) * kFluid_AreaPixels + middle);
    b->way[i] = IntMax(across[i % 3], down[i / 3]);
  }
  for (int i = 0; i < kCells; i++) b->shown[i] = ShownOf(b, i);
}

static void LimitX(Bounds *b, bool is_left, int shown) {
  if (is_left) b->left = IntMax(b->left, -shown);
  else b->right = IntMin(b->right, kFluid_AreaPixels + shown);
}

static void LimitY(Bounds *b, bool is_top, int shown) {
  if (is_top) b->top = IntMax(b->top, -shown);
  else b->bottom = IntMin(b->bottom, kFluid_AreaPixels + shown);
}

// Where the land beside a corner is hidden as well, the corner needs no way around it.
static int Spare(const Bounds *b, int cell) { return 4 * IntMax(0, b->half - b->shown[cell]); }

// A hidden corner screen. The picture passes its corner on one side or on the other, and right on the corner's
// diagonal on both, so it turns around it as he does.
static void PassCorner(Bounds *b, bool is_left, bool is_top) {
  const int cell = (is_top ? 0 : 6) + (is_left ? 0 : 2), over = is_top ? 1 : 7, beside = is_left ? 3 : 5;
  const int across = is_left ? b->x : kFluid_AreaPixels - b->x, down = is_top ? b->y : kFluid_AreaPixels - b->y;
  LimitX(b, is_left, b->shown[cell] + kPerStep * IntMax(0, down - across) + Spare(b, over));
  LimitY(b, is_top, b->shown[cell] + kPerStep * IntMax(0, across - down) + Spare(b, beside));
}

// A hidden screen beside him that ends at a corner he can go around: near its end the picture leaves it early.
static void PassEnd(Bounds *b, bool is_left, bool is_top) {
  const int corner = (is_top ? 0 : 6) + (is_left ? 0 : 2), over = is_top ? 1 : 7, beside = is_left ? 3 : 5;
  const int across = is_left ? b->x : kFluid_AreaPixels - b->x, down = is_top ? b->y : kFluid_AreaPixels - b->y;
  const int way = kPerStep * (across + down) + Spare(b, corner);
  // The far side of the screen beside him starts where his own does.
  LimitY(b, !is_top, b->shown[beside] + way + Spare(b, over) - kFluid_AreaPixels);
  LimitX(b, !is_left, b->shown[over] + way + Spare(b, beside) - kFluid_AreaPixels);
}

static int Between(int at, int low, int high) { return low > high ? (low + high) / 2 : clampi(at, low, high); }

void Fluid_KeepInBounds(int feet_x, int feet_y, int *x, int *y) {
  const int wide = g_zenv.ppu->extraLeftRight, tall = g_zenv.ppu->extraTopBottom;
  const int below = tall ? tall : (g_config.extend_y ? kRim : 0);
  Bounds b = {.half = kBaseWidth / 2 + wide + kRim, .left = -kFar, .top = -kFar, .right = kFar, .bottom = kFar};
  LookAround(&b, feet_x, feet_y);
  LimitX(&b, true, b.shown[3]), LimitX(&b, false, b.shown[5]), LimitY(&b, true, b.shown[1]), LimitY(&b, false, b.shown[7]);
  for (int i = 0; i < 4; i++) PassEnd(&b, (i & 1) != 0, (i & 2) != 0), PassCorner(&b, (i & 1) != 0, (i & 2) != 0);
  const int x0 = feet_x - b.x, y0 = feet_y - b.y;
  *x = Between(*x, x0 + b.left + wide, x0 + b.right - wide - kBaseWidth);
  *y = Between(*y, y0 + b.top + tall, y0 + b.bottom - below - kBaseHeight);
}
