/* @layer core-game-hooks @kind native */
// The black over what the player has not seen yet, laid on the finished line. It covers ground and figures alike,
// so nothing that lives in an unseen half gives itself away. Link and the HUD stay above it. Where a room ends at
// the black, its last row of pixels runs out softly into it.
#include "../game_hooks_internal.h"
#include "fluid_sight.h"

enum { kQuarter = 256,
       kSoft = 28,
       kFirstLine = 1,  // the hardware shows a background from its second line on
       kFar = 0x7fff };

// Per column of the picture: how much of the black is gone, and the last uncovered pixel above and below, the one
// below from the picture before.
static uint16 s_share[kPpuXPixels];
static uint32 s_edge_above[kPpuXPixels], s_edge_below[kPpuXPixels];
static int s_row_above[kPpuXPixels], s_row_below[kPpuXPixels];
static bool s_found_below[kPpuXPixels];

bool Fluid_VeilIsOn(void) {
  const int module = main_module_index == MODULE_MENU ? saved_module_for_menu : main_module_index;
  return Fluid_On(kFluid_Rooms) && module == MODULE_DUNGEON && (!Fluid_IsSleeping() || Fluid_IsLeftPlace()) && (!hdr_dungeon_dark_with_lantern || Fluid_LightDrawsDark());
}

static void NoteShare(int left, int right, int share, int view_left, int width) {
  const int to = clampi(right - view_left, 0, width);
  for (int i = clampi(left - view_left, 0, width); i < to; i++) s_share[i] = (uint16)IntMax(s_share[i], share);
}

static void NoteShares(int view_left, int y, int width) {
  const FluidRect room = Fluid_RoomRect(dungeon_room_index);
  memset(s_share, 0, sizeof(s_share));
  if (y >= room.y && y < room.y + room.h)
    for (int i = 0; i < 2; i++)
      NoteShare(room.x + i * kQuarter, room.x + (i + 1) * kQuarter, Fluid_QuarterShare((y - room.y) / kQuarter * 2 + i), view_left, width);
  for (int i = 0; i < kFluid_Sides; i++) {
    int share;
    const FluidRect *part = Fluid_SidePart(i, &share);
    if (y >= part->y && y < part->y + part->h) NoteShare(part->x, part->x + part->w, share, view_left, width);
  }
}

static uint32 Scaled(uint32 c, int share) {
  return ((c & 0xff00ff) * share >> 8 & 0xff00ff) | ((c & 0x00ff00) * share >> 8 & 0x00ff00);
}

static uint32 Brighter(uint32 a, uint32 b) {
  uint32 out = 0;
  for (int shift = 0; shift < 24; shift += 8) out |= (uint32)IntMax(a >> shift & 0xff, b >> shift & 0xff) << shift;
  return out;
}

static int Fade(int distance) {
  const int left = kSoft - distance;
  return left <= 0 ? 0 : left * left * kFluid_Whole / (kSoft * kSoft);
}

// The nearest end of the uncovered part, along the row or in the column, as a colour that fades with the distance.
static uint32 RunOut(const uint32 *line, int i, int row, int lit_left, int lit_right) {
  int distance = kFar;
  uint32 colour = 0;
  if (i - lit_left < distance) distance = i - lit_left, colour = line[lit_left < 0 ? 0 : lit_left];
  if (lit_right - i < distance) distance = lit_right - i, colour = line[lit_right];
  if (row - s_row_above[i] < distance) distance = row - s_row_above[i], colour = s_edge_above[i];
  if (s_row_below[i] > row && s_row_below[i] - row < distance) distance = s_row_below[i] - row, colour = s_edge_below[i];
  return distance >= kSoft ? 0 : Scaled(colour, Fade(distance));
}

static void NoteEdges(const uint32 *line, const uint16 *shown, const uint8 *owner, int row, int width) {
  for (int i = 0; i < width; i++) {
    if (s_share[i] < kFluid_Whole || Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    if (!s_found_below[i]) s_found_below[i] = true, s_row_below[i] = row, s_edge_below[i] = line[i];
    s_row_above[i] = row, s_edge_above[i] = line[i];
  }
}

static void BeginPicture(void) {
  for (int i = 0; i < kPpuXPixels; i++) {
    if (!s_found_below[i]) s_row_below[i] = -1;
    s_found_below[i] = false, s_row_above[i] = -kFar;
  }
}

// With |shares| the host lays the black on, over light and all, and the line keeps the ground where some of it shows.
void Fluid_VeilLine(uint32 *line, const uint16 *shown, const uint8 *owner, int row, uint32 *shares) {
  static uint32 own[kPpuXPixels];
  static int next_lit[kPpuXPixels + 1];
  const Ppu *ppu = g_zenv.ppu;
  const int width = 256 + 2 * ppu->extraLeftRight;
  int view_x, view_y;
  Fluid_ViewPlace(&view_x, &view_y);
  if (row == 0) BeginPicture();
  NoteShares(view_x - ppu->extraLeftRight, view_y - ppu->extraTopBottom + row + kFirstLine, width);
  next_lit[width] = kFar;
  for (int i = width - 1; i >= 0; i--) next_lit[i] = s_share[i] == kFluid_Whole ? i : next_lit[i + 1];
  NoteEdges(line, shown, owner, row, width);
  memcpy(own, line, (size_t)width * sizeof(uint32));
  for (int i = 0, lit = -kFar; i < width; i++) {
    if (s_share[i] == kFluid_Whole) {
      lit = i;
      continue;
    }
    if (Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    if (shares != NULL) {
      shares[i] = (shares[i] & ~0xff00u) | (uint32)(s_share[i] * 255 / kFluid_Whole) << 8;
      if (s_share[i] == 0) line[i] = 0;
      continue;
    }
    const uint32 soft = RunOut(own, i, row, lit, next_lit[i] == kFar ? kFar * 2 : next_lit[i]);
    line[i] = Brighter(Scaled(own[i], s_share[i]), soft);
  }
}
