/* @layer core-game-hooks @kind native */
// Cut ground in a place the player comes back to. The game has made it whole. It is cut again until the time a way
// there and back takes in the original has passed; then every bush stands up out of a small cloud of its own, one
// after the other. What lies outside the picture is whole without one.
#include "../game_hooks_internal.h"
#include "src/overworld.h"
#include "fluid_state.h"

enum { kColumns = 64,
       kCellPixels = 16,
       kAround = 64,
       kScreenWidth = 256,
       kScreenHeight = 224,
       kTurns = 24,
       kFramesApart = 3,
       kMostPuffs = 9,
       kMostCells = countof(((FluidLeftPlace *)0)->cut_pos),
       kPutOff = 90 };

typedef enum { kCut_Whole,
               kCut_Waits,
               kCut_Puffs } CutStep;

typedef struct {
  uint8 step;
  uint16 whole;
  int smoke;
} CutCell;

static CutCell s_cells[kMostCells];

static int CellX(uint16 pos) { return Fluid_AreaRect(Fluid_AreaNow()).x + ((pos >> 1) & (kColumns - 1)) * kCellPixels; }
static int CellY(uint16 pos) { return Fluid_AreaRect(Fluid_AreaNow()).y + (pos >> 7) * kCellPixels; }

// Near the picture the game keeps the ground in the picture memory; further away it reads the map when it gets there.
static bool IsNear(uint16 pos) {
  int x = CellX(pos) - BG2HOFS_copy2, y = CellY(pos) - BG2VOFS_copy2;
  return x > -kAround && x < kScreenWidth + kAround && y > -kAround && y < kScreenHeight + kAround;
}

static void LayCell(uint16 pos, uint16 word) {
  dung_bg2[pos >> 1] = word;
  if (!IsNear(pos)) return;
  const uint16 *tiles = GetMap16toMap8Table() + word * 4;
  uint16 *to = &g_zenv.vram[Overworld_FindMap16VRAMAddress(pos)];
  to[0] = tiles[0], to[1] = tiles[1], to[0x20] = tiles[2], to[0x21] = tiles[3];
}

// The game lays these changes again after a map or a menu.
static void ForgetChange(uint16 pos, uint16 whole) {
  for (int i = 0; i < num_memorized_tiles >> 1; i++)
    if (memorized_tile_addr[i] == pos) memorized_tile_value[i] = whole;
}

static bool PlayerStandsOn(uint16 pos) {
  int x = CellX(pos), y = CellY(pos);
  return link_x_coord + 16 > x - 2 && link_x_coord < x + 18 && link_y_coord + 24 > y - 2 && link_y_coord + 8 < y + 18;
}

void Fluid_CutAgain(const FluidLeftPlace *p) {
  for (int i = 0; i < p->cut_count; i++) {
    uint16 pos = p->cut_pos[i], whole = dung_bg2[pos >> 1];
    s_cells[i] = (CutCell){.step = whole == p->cut_word[i] ? kCut_Whole : kCut_Waits, .whole = whole};
    if (s_cells[i].step == kCut_Whole) continue;
    LayCell(pos, p->cut_word[i]);
    Overworld_Memorize_Map16_Change(pos, p->cut_word[i]);
  }
}

static int PuffsNow(int count) {
  int puffs = 0;
  for (int i = 0; i < count; i++) puffs += s_cells[i].step == kCut_Puffs;
  return puffs;
}

static void MakeWhole(CutCell *cell, uint16 pos) {
  LayCell(pos, cell->whole);
  ForgetChange(pos, cell->whole);
  cell->step = kCut_Whole;
}

static void StandUp(CutCell *cell, uint16 pos, int count, uint32 late) {
  if (!IsNear(pos)) {
    MakeWhole(cell, pos);
    return;
  }
  if (PuffsNow(count) >= kMostPuffs && late < kPutOff) return;
  FluidBody body = {.x = (uint16)(CellX(pos) + 8), .y = (uint16)(CellY(pos) + kCellPixels), .width = kCellPixels, .height = kCellPixels};
  cell->smoke = Fluid_Puff(kSmoke_Grow, 0, &body);
  cell->step = kCut_Puffs;
}

// True while something is still cut that will not stay so.
bool Fluid_RegrowFrame(const FluidLeftPlace *p, uint32 back_at) {
  bool waits = false;
  for (int i = 0; i < p->cut_count; i++) {
    CutCell *cell = &s_cells[i];
    const uint16 pos = p->cut_pos[i];
    const uint32 at = back_at + (uint32)(i % kTurns * kFramesApart), now = Fluid_ShownFrames();
    if (cell->step == kCut_Whole) continue;
    waits = true;
    if (now < at || PlayerStandsOn(pos)) continue;
    if (cell->step == kCut_Waits) StandUp(cell, pos, p->cut_count, now - at);
    else if (Smoke_Covers(cell->smoke)) MakeWhole(cell, pos);
  }
  return waits;
}
