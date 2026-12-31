/* @layer core-game-hooks @kind native */
// The black over what the player has not seen yet, laid on the finished line. It covers ground and figures alike,
// so nothing that lives in an unseen half gives itself away. Link and the HUD stay above it.
#include "../game_hooks_internal.h"
#include "fluid_sight.h"

enum { kQuarter = 256, kMostParts = 8, kFirstLine = 1 };  // the hardware shows a background from its second line on

typedef struct {
  int left, right, share;
} Part;

bool Fluid_VeilIsOn(void) {
  const int module = main_module_index == MODULE_MENU ? saved_module_for_menu : main_module_index;
  if (!Fluid_On(kFluid_Rooms) || module != MODULE_DUNGEON || Fluid_IsSleeping()) return false;
  return Fluid_ViewIsKnown() || Fluid_SeesBeyond();
}

static void Darken(uint32 *line, const uint16 *shown, const uint8 *owner, const Part *part, int left, int width) {
  const int from = clampi(part->left - left, 0, width), to = clampi(part->right - left, 0, width);
  for (int i = from; i < to; i++) {
    if (Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    uint32 c = line[i];
    line[i] = ((c & 0xff00ff) * part->share >> 8 & 0xff00ff) | ((c & 0x00ff00) * part->share >> 8 & 0x00ff00);
  }
}

void Fluid_VeilLine(uint32 *line, const uint16 *shown, const uint8 *owner, int row) {
  const Ppu *ppu = g_zenv.ppu;
  int view_x, view_y;
  Fluid_ViewPlace(&view_x, &view_y);
  const int left = view_x - ppu->extraLeftRight, y = view_y - ppu->extraTopBottom + row + kFirstLine;
  FluidRect room = Fluid_RoomRect(dungeon_room_index);
  Part parts[kMostParts];
  int count = 0;
  if (y >= room.y && y < room.y + room.h)
    for (int i = 0; i < 2; i++)
      parts[count++] = (Part){ room.x + i * kQuarter, room.x + (i + 1) * kQuarter, Fluid_QuarterShare((y - room.y) / kQuarter * 2 + i) };
  for (int i = 0; i < kFluid_Sides; i++) {
    int share;
    const FluidRect *part = Fluid_SidePart(i, &share);
    if (y >= part->y && y < part->y + part->h) parts[count++] = (Part){ part->x, part->x + part->w, share };
  }
  for (int i = 0; i < count; i++)
    if (parts[i].share < kFluid_Whole) Darken(line, shown, owner, &parts[i], left, 256 + 2 * ppu->extraLeftRight);
}
