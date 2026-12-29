/* @layer core-game-hooks @kind native */
// The bully mixes the pots: two of them change places on a bow around each other. From the third round
// on some moves only pretend, and from the fifth two pairs move at once.
#include "grove_internal.h"

enum {
  kMiddleX = 248,
  kMiddleY = 304,
  kBow = 22,             // how far a pot swings out on its way, in pixels
  kFramesFirst = 34,     // a move of round n takes kFramesFirst - n * kFramesLess frames
  kFramesLess = 3,
  kFramesLeast = 10,
  kMovesMore = 2,        // every round
  kFalseFrom = 3,
  kFalseOdds = 56,       // of 256
  kTwoFrom = 5,
  kTwoOdds = 90,
  kNone = 0xff,
};

static const GrovePoint kPlaces[4][kGrove_MaxPots] = {
  {{0, -32}, {50, 16}, {-50, 16}},
  {{41, -23}, {41, 23}, {-41, 23}, {-41, -23}},
  {{0, -32}, {55, -10}, {34, 26}, {-34, 26}, {-55, -10}},
  {{29, -28}, {58, 0}, {29, 28}, {-29, 28}, {-58, 0}, {-29, -28}},
};

static GrovePoint PlaceAt(int place) {
  GrovePoint p = kPlaces[g_grove->pots.count - 3][place];
  return (GrovePoint){(int16)(kMiddleX + p.x), (int16)(kMiddleY + p.y)};
}

static uint8 Below(int limit) { return (uint8)(Grove_Random() * limit >> 8); }

static uint8 Other(int not_this) {
  int count = g_grove->pots.count;
  return (uint8)((not_this + 1 + Below(count - 1)) % count);
}

// Two pots that are neither of the first pair, or none.
static void SecondPair(GrovePots *p) {
  p->c = p->d = kNone;
  if (!(Grove_PotRules()->tricks & kGroveTrick_Two) || g_grove->round < kTwoFrom || p->count < 4 || Grove_Random() >= kTwoOdds) return;
  for (int i = 0; i < p->count; i++) {
    if (i == p->a || i == p->b) continue;
    if (p->c == kNone) p->c = (uint8)i;
    else if (p->d == kNone) p->d = (uint8)i;
  }
}

static void NextMove(GrovePots *p) {
  p->a = Below(p->count);
  p->b = Other(p->a);
  p->kind = (Grove_PotRules()->tricks & kGroveTrick_False) && g_grove->round >= kFalseFrom && Grove_Random() < kFalseOdds;
  SecondPair(p);
  p->frame = 0;
  int frames = kFramesFirst - g_grove->round * kFramesLess;
  p->frames = (uint8)(frames < kFramesLeast ? kFramesLeast : frames);
}

void GrovePots_StartMix(void) {
  const GrovePotRules *rules = Grove_PotRules();
  int moves = rules->moves + (g_grove->round - 1) * kMovesMore;
  g_grove->pots.moves_left = (uint8)(moves > rules->most_moves ? rules->most_moves : moves);
  NextMove(&g_grove->pots);
}

static void Swap(GrovePots *p, int a, int b) {
  uint8 place = p->place[a];
  p->place[a] = p->place[b];
  p->place[b] = place;
}

// One frame of the mixing. True when the last move is done.
bool GrovePots_Mix(void) {
  GrovePots *p = &g_grove->pots;
  if (++p->frame < p->frames) return false;
  if (!p->kind) Swap(p, p->a, p->b);
  if (p->c != kNone) Swap(p, p->c, p->d);
  sound_effect_1 = 0x13;
  p->a = p->b = kNone;
  p->c = p->d = kNone;
  if (--p->moves_left == 0) return true;
  NextMove(p);
  return false;
}

// Part |t| of 256 of the way, slow at both ends.
static int Eased(int t) { return t * t / 256 * (768 - 2 * t) / 256; }

static GrovePoint OnTheWay(GrovePoint from, GrovePoint to, int t, int bow) {
  int dx = to.x - from.x, dy = to.y - from.y, length = Grove_Root(dx * dx + dy * dy);
  int out = bow * 4 * t / 256 * (256 - t) / 256;
  return (GrovePoint){(int16)(from.x + dx * t / 256 - dy * out / length),
                      (int16)(from.y + dy * t / 256 + dx * out * 5 / 8 / length)};
}

// Where pot |i| stands or moves now.
GrovePoint GrovePots_Spot(int i) {
  const GrovePots *p = &g_grove->pots;
  GrovePoint here = PlaceAt(p->place[i]);
  int partner = i == p->a ? p->b : i == p->b ? p->a
                               : i == p->c   ? p->d
                               : i == p->d   ? p->c
                                             : kNone;
  if (g_grove->phase != kGrove_Play || partner == kNone) return here;
  int t = Eased(p->frame * 256 / p->frames);
  if (p->kind && (i == p->a || i == p->b)) t = (t < 128 ? t : 256 - t) * 7 / 8;
  return OnTheWay(here, PlaceAt(p->place[partner]), t, kBow);
}
