/* @layer core-game-hooks @kind native */
// A sprite pack's bank colors, carried through the game's fades.
//
// A pack row replaces one sprite row of sixteen colors. The game darkens a room, fades a screen and
// flashes it by rewriting that row every frame, and a private bank would stand still while everything
// around it changed. The bank is therefore rebuilt for every drawn frame from two rows the game already
// keeps: the row at rest (the unfaded copy in aux_palette_buffer) and the row on screen (the PPU's
// CGRAM). What the game is doing to the row is read off as a curve, level at rest to level on screen,
// and the pack's colors are put through the same curve.
//
//  - A row at rest gives the pack colors as they are. So does a row whose colors on screen are not a
//    fade of the unfaded copy (IsFade): the intro's scenes load their rows without touching that copy.
//  - A pack color equal to the game's own color at that place takes the game's color on screen, so a
//    pack that keeps the stock colors is exact in every fade.
//  - The game fades some rows by halves (its room filter leaves the last eight colors of row 5 alone),
//    so a row with one half at rest, or whose halves do not make one fade together, is followed half
//    by half: a pack color follows the half its place is in, as it would in the game's own row.
//  - Any other color goes through the curve: the levels the row holds are known points (several places
//    with the same level are averaged), the other sprite rows that are fading give the levels it lacks
//    (AddHints), and what is still missing is worked out from the game's plain filters (SolveBySteps)
//    or interpolated. The three
//    channels share one curve while they agree to within a level, which is every plain fade; a tinted
//    effect gives each channel its own.
//
// The unfaded copy is itself flat white while a warp whites the screen out; the last colors it held
// stand in for it then. The brightness register needs nothing here: the PPU applies it to
// every CGRAM entry, the banks included.
#include "game_hooks_internal.h"
#include "sprite_replace_table.h"

enum { kLevels = 32,
       kRowColors = 16,
       kNoLevel = -1 };

typedef struct Curve {
  int sum[kLevels], n[kLevels];
  int8 out[kLevels], lo[kLevels], hi[kLevels];
} Curve;

static uint16 s_rest[8][kRowColors];
static uint8 s_rest_known[8];
static const uint16 *s_cgram;

static int Channel(uint16 color, int c) { return (color >> (c * 5)) & 31; }

static void CurveAdd(Curve *curve, const uint16 *ref, const uint16 *cur, int from, int to, int c) {
  for (int i = from; i < to; i++) {
    int level = Channel(ref[i], c), shown = Channel(cur[i], c);
    if (curve->n[level] == 0 || shown < curve->lo[level]) curve->lo[level] = (int8)shown;
    if (curve->n[level] == 0 || shown > curve->hi[level]) curve->hi[level] = (int8)shown;
    curve->sum[level] += shown;
    curve->n[level]++;
  }
}

// True when the row on screen is the row at rest put through a fade: in each channel a level at rest
// has one level on screen (to within kFadeSpread), and a brighter level at rest is never darker on
// screen. A scene that loads other colors into the row without touching the unfaded copy fails this,
// and the pack's colors are then shown as they are.
static bool IsFade(const Curve *each) {
  enum { kFadeSpread = 2 };
  for (int c = 0; c < 3; c++) {
    int floor = 0;
    for (int v = 0; v < kLevels; v++) {
      if (each[c].n[v] == 0) continue;
      if (each[c].hi[v] - each[c].lo[v] > kFadeSpread) return false;
      if (each[c].hi[v] + kFadeSpread < floor) return false;
      if (each[c].lo[v] > floor) floor = each[c].lo[v];
    }
  }
  return true;
}

// The game's plain filters move every level one step a frame and stop it at an end: up to white, down
// to black, down from white to the row at rest, or up from black to it. |amount| is the steps taken so
// far for the first two and the level the fade has reached for the last two.
static int StepValue(int model, int v, int amount) {
  switch (model) {
    case 0: return v + amount > 31 ? 31 : v + amount;
    case 1: return v - amount < 0 ? 0 : v - amount;
    case 2: return v > amount ? v : amount;
    default: return v < amount ? v : amount;
  }
}

// Fills the unknown levels exactly when the known points are one of those filters.
static bool SolveBySteps(Curve *curve, int first, int last) {
  // A row gone all white or all black no longer tells how far the filter went: taken as all the way.
  const int up = curve->out[first] == 31 ? 31 : curve->out[first] - first;
  const int down = curve->out[last] == 0 ? 31 : last - curve->out[last];
  const int amounts[4] = {up, down, curve->out[first], curve->out[last]};
  for (int model = 0; model < 4; model++) {
    bool fits = amounts[model] >= 0;
    for (int v = 0; v < kLevels && fits; v++)
      fits = curve->n[v] == 0 || curve->out[v] == StepValue(model, v, amounts[model]);
    if (!fits) continue;
    for (int v = 0; v < kLevels; v++)
      if (curve->n[v] == 0) curve->out[v] = (int8)StepValue(model, v, amounts[model]);
    return true;
  }
  return false;
}

// Turns the known points into a full curve: exactly when they are one of the game's plain filters.
// Otherwise the level between two points is interpolated, and past the last point on either side the
// curve keeps the slope of the whole range, or the one point's offset.
static void CurveSolve(Curve *curve) {
  int first = kNoLevel, last = kNoLevel;
  for (int v = 0; v < kLevels; v++) {
    if (curve->n[v] == 0) continue;
    curve->out[v] = (int8)((curve->sum[v] * 2 + curve->n[v]) / (curve->n[v] * 2));
    if (first == kNoLevel) first = v;
    last = v;
  }
  if (first == kNoLevel) {
    for (int v = 0; v < kLevels; v++) curve->out[v] = (int8)v;
    return;
  }
  if (SolveBySteps(curve, first, last)) return;
  int rise = curve->out[last] - curve->out[first], run = last - first;
  for (int v = 0, lo = kNoLevel; v < kLevels; v++) {
    if (curve->n[v] != 0) {
      lo = v;
      continue;
    }
    int hi = v;
    while (hi < kLevels && curve->n[hi] == 0) hi++;
    int value;
    if (lo != kNoLevel && hi < kLevels)
      value = curve->out[lo] + ((curve->out[hi] - curve->out[lo]) * (v - lo) * 2 + (hi - lo)) / ((hi - lo) * 2);
    else if (run == 0)
      value = curve->out[first] + (v - first);
    else if (lo == kNoLevel)
      value = curve->out[first] - (rise * (first - v) * 2 + run) / (run * 2);
    else
      value = curve->out[last] + (rise * (v - last) * 2 + run) / (run * 2);
    curve->out[v] = (int8)(value < 0 ? 0 : value > 31 ? 31
                                                      : value);
  }
}

// True when each channel's own points lie within a level of the shared ones.
static bool ChannelsAgree(const Curve *shared, const Curve *each) {
  for (int c = 0; c < 3; c++)
    for (int v = 0; v < kLevels; v++) {
      if (each[c].n[v] == 0) continue;
      int own = each[c].sum[v] * shared->n[v], all = shared->sum[v] * each[c].n[v];
      int scale = each[c].n[v] * shared->n[v];
      if (own - all > scale || all - own > scale) return false;
    }
  return true;
}

static bool White(const uint16 *row, int from, int to) {
  for (int i = from; i < to; i++)
    if ((row[i] & 0x7fff) != 0x7fff) return false;
  return true;
}

// The places |from|..|to| of sprite row |row| at rest: the game's unfaded copy, or the last one it held
// while a warp's whiteout has that copy flat white.
static void RestRange(int row, int from, int to, uint16 *ref) {
  const uint16 *aux = aux_palette_buffer + 0x80 + row * kRowColors;
  uint8 bit = (uint8)(from == 1 ? 1 : 2);
  if (!White(aux, from, to)) {
    memcpy(s_rest[row] + from, aux + from, (to - from) * sizeof(uint16));
    s_rest_known[row] |= bit;
  }
  memcpy(ref + from, (s_rest_known[row] & bit) ? s_rest[row] + from : aux + from, (to - from) * sizeof(uint16));
}

void ReplacePalette_RestRow(int row, uint16 *out) {
  out[0] = 0;
  RestRange(row, 1, kRowColors / 2, out);
  RestRange(row, kRowColors / 2, kRowColors, out);
}

static bool Same(const uint16 *a, const uint16 *b, int from, int to) {
  return memcmp(a + from, b + from, (to - from) * sizeof(uint16)) == 0;
}

// True when the other rows show one level on screen for each level at rest, and the same one as the
// row itself wherever both hold that level.
static bool HintsFit(const Curve *curve, const Curve *hint) {
  for (int v = 0; v < kLevels; v++) {
    if (hint->n[v] == 0) continue;
    if (hint->lo[v] != hint->hi[v]) return false;
    if (curve->n[v] != 0 && (hint->lo[v] < curve->lo[v] || hint->lo[v] > curve->hi[v])) return false;
  }
  return true;
}

static void HintsAdopt(Curve *curve, const Curve *hint) {
  if (!HintsFit(curve, hint)) return;
  for (int v = 0; v < kLevels; v++) {
    if (curve->n[v] != 0 || hint->n[v] == 0) continue;
    curve->sum[v] = curve->lo[v] = curve->hi[v] = hint->lo[v];
    curve->n[v] = 1;
  }
}

// A row holds fifteen colors, so most levels are missing from its curve. The game's filters run over
// all the sprite rows at once: the levels this row lacks are read off the other rows that are fading,
// when they tell one story and it is the row's own.
static void AddHints(Curve *shared, Curve *each) {
  enum { kHalf = kRowColors / 2,
         kHalves = 16 };
  Curve hint_shared, hint_each[3];
  memset(&hint_shared, 0, sizeof(hint_shared));
  memset(hint_each, 0, sizeof(hint_each));
  for (int h = 0; h < kHalves; h++) {
    const uint16 *aux = aux_palette_buffer + 0x80 + h * kHalf, *cur = s_cgram + 0x80 + h * kHalf;
    int from = (h & 1) ? 0 : 1;
    if (White(aux, from, kHalf) || Same(aux, cur, from, kHalf)) continue;
    for (int c = 0; c < 3; c++) {
      CurveAdd(&hint_shared, aux, cur, from, kHalf, c);
      CurveAdd(&hint_each[c], aux, cur, from, kHalf, c);
    }
  }
  HintsAdopt(shared, &hint_shared);
  for (int c = 0; c < 3; c++) HintsAdopt(&each[c], &hint_each[c]);
}

// Puts the pack colors |from|..|to| through what the game did to the same places of its row. Returns
// false, leaving them as the pack has them, when those places are not a fade of the row at rest.
static bool FillRange(uint16 *bank, const uint16 *pack, const uint16 *ref, const uint16 *cur, int from, int to) {
  Curve shared, each[3];
  memset(&shared, 0, sizeof(shared));
  memset(each, 0, sizeof(each));
  for (int c = 0; c < 3; c++) {
    CurveAdd(&shared, ref, cur, from, to, c);
    CurveAdd(&each[c], ref, cur, from, to, c);
  }
  if (!IsFade(each)) return false;
  bool agree = ChannelsAgree(&shared, each);
  AddHints(&shared, each);
  CurveSolve(&shared);
  for (int c = 0; c < 3 && !agree; c++) CurveSolve(&each[c]);
  for (int i = from; i < to; i++) {
    if ((pack[i] & 0x7fff) == (ref[i] & 0x7fff)) {
      bank[i] = cur[i];
      continue;
    }
    uint16 color = 0;
    for (int c = 0; c < 3; c++) {
      const Curve *curve = agree ? &shared : &each[c];
      color |= (uint16)(curve->out[Channel(pack[i], c)] << (c * 5));
    }
    bank[i] = color;
  }
  return true;
}

void ReplacePalette_Fill(uint16 *bank, const uint16 *pack, int row, bool follows, const uint16 *cgram) {
  enum { kHalf = kRowColors / 2 };
  const uint16 *cur = cgram + 0x80 + row * kRowColors;
  uint16 ref[kRowColors] = {0};
  s_cgram = cgram;
  RestRange(row, 1, kHalf, ref);
  RestRange(row, kHalf, kRowColors, ref);
  memcpy(bank, pack, kRowColors * sizeof(uint16));
  bank[0] = 0;
  if (!follows) return;
  bool low_rests = Same(ref, cur, 1, kHalf), high_rests = Same(ref, cur, kHalf, kRowColors);
  if (low_rests && high_rests) return;
  if (!low_rests && !high_rests && FillRange(bank, pack, ref, cur, 1, kRowColors)) return;
  if (!low_rests) FillRange(bank, pack, ref, cur, 1, kHalf);
  if (!high_rests) FillRange(bank, pack, ref, cur, kHalf, kRowColors);
}
