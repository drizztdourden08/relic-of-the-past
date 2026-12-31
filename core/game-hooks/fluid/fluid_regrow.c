/* @layer core-game-hooks @kind native */
// Changed ground becomes whole again, one piece after the other, each out of a small cloud of its own, and none before
// a way there and back would have ended in the original. The time of each is fixed when the player leaves, so the place
// he sees beside him and the one he comes back to agree. What lies outside the picture is whole without a cloud.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kCellPixels = 16,
       kTurns = 24,
       kFramesApart = 3,
       kMostPuffs = 9,
       kPutOff = 90 };

typedef enum { kCut_Whole,
               kCut_Waits,
               kCut_Puffs } CutStep;

typedef struct {
  uint8 step;
  int smoke;
} CutCell;

static CutCell s_cells[kFluid_Cuts];

static uint32 WholeAt(const FluidLeftPlace *p, int i) { return p->left_at + kFluid_TwoCrossings + (uint32)(i % kTurns * kFramesApart); }

static bool PlayerStandsOn(const FluidCut *cut) {
  int x, y;
  Fluid_CutCorner(cut, &x, &y);
  return link_x_coord + 16 > x - 2 && link_x_coord < x + 18 && link_y_coord + 24 > y - 2 && link_y_coord + 8 < y + 18;
}

void Fluid_RegrowBegin(const FluidLeftPlace *p, bool is_whole_now) {
  for (int i = 0; i < p->cut_count; i++) {
    const bool waits = !is_whole_now || Fluid_ShownFrames() < WholeAt(p, i);
    s_cells[i] = (CutCell){.step = waits ? kCut_Waits : kCut_Whole};
    if (waits && is_whole_now) Fluid_LayCut(&p->cuts[i], false);
  }
}

static int PuffsNow(int count) {
  int puffs = 0;
  for (int i = 0; i < count; i++) puffs += s_cells[i].step == kCut_Puffs;
  return puffs;
}

static void MakeWhole(CutCell *cell, const FluidCut *cut) {
  Fluid_LayCut(cut, true);
  cell->step = kCut_Whole;
}

static void StandUp(CutCell *cell, const FluidCut *cut, int count, uint32 late) {
  if (!Fluid_CutIsNear(cut)) {
    MakeWhole(cell, cut);
    return;
  }
  if (PuffsNow(count) >= kMostPuffs && late < kPutOff) return;
  int x, y;
  Fluid_CutCorner(cut, &x, &y);
  FluidBody body = {.x = (uint16)(x + kCellPixels / 2), .y = (uint16)(y + kCellPixels), .width = kCellPixels, .height = kCellPixels};
  cell->smoke = Fluid_Puff(kSmoke_Grow, 0, &body);
  cell->step = kCut_Puffs;
}

bool Fluid_RegrowFrame(const FluidLeftPlace *p) {
  bool waits = false;
  for (int i = 0; i < p->cut_count; i++) {
    CutCell *cell = &s_cells[i];
    const FluidCut *cut = &p->cuts[i];
    if (cell->step == kCut_Whole) continue;
    waits = true;
    const uint32 now = Fluid_ShownFrames(), at = WholeAt(p, i);
    if (now < at || PlayerStandsOn(cut)) continue;
    if (cell->step == kCut_Waits) StandUp(cell, cut, p->cut_count, now - at);
    else if (Smoke_Covers(cell->smoke)) MakeWhole(cell, cut);
  }
  return waits;
}
