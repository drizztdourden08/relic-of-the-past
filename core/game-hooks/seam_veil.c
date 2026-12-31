/* @layer core-game-hooks @kind native */
// The veil of an area ends softly at its border (seam_veil.h): near the border the picture goes over into the colors it
// has without the veil.
#include "game_hooks_internal.h"
#include "seam_colors.h"
#include "seam_veil.h"
#include "shown_area.h"

enum {
  kReach = 64,
  kWoods = 0x00,
  kDarkWoods = 0x40,
  kMire = 0x70,
  kWorldEnd = 4096,
  kViewWidth = 256,
  kStageAfterRain = 2,
  kPlayerLayer = 0x0800,
  kChannelMask = 31,
};

static bool IsVeiled(const Ppu *ppu) {
  const int area = ShownArea();
  if (area != kWoods && area != kDarkWoods && area != kMire) return false;
  // In the first night every area lies in the rain, so there is no edge to it.
  return SeamColors_IsLand(ppu) && ppu->mathEnabled && sram_progress_indicator >= kStageAfterRain;
}

// How near a place is to a border of the area, kReach right at it. The end of the world is none.
static int NearnessOf(int at, int start, int end) {
  const int before = start > 0 ? at - start : kReach, after = end < kWorldEnd ? end - 1 - at : kReach;
  return IntMax(0, kReach - IntMax(0, IntMin(before, after)));
}

static void Thin(const Ppu *ppu, PpuZbufType drawn, int nearness, uint8 *pixel) {
  if (drawn & kPlayerLayer) return;
  const uint16 color = ppu->cgram[drawn & 0xff];
  const uint8 plain[3] = {ppu->brightnessMult[color >> 10 & kChannelMask], ppu->brightnessMult[color >> 5 & kChannelMask],
                          ppu->brightnessMult[color & kChannelMask]};
  for (int i = 0; i < 3; i++) pixel[i] = (uint8)(pixel[i] + (plain[i] - pixel[i]) * nearness / kReach);
}

void SeamVeil_Line(const Ppu *ppu, int y, uint8 *pixels) {
  if (!IsVeiled(ppu)) return;
  const int width = kViewWidth + 2 * ppu->extraLeftRight;
  const PpuZbufType *drawn = ppu->bgBuffers[0].data + kPpuExtraLeftRight - ppu->extraLeftRight;
  const int start_x = ow_scroll_vars0.xstart, end_x = ow_scroll_vars0.xend + kViewWidth;
  const int size = end_x - start_x, start_y = ow_scroll_vars0.ystart;
  int left, top;
  SeamColors_Corner(ppu, &left, &top);
  if (top + y < start_y || top + y >= start_y + size) return;
  const int down = NearnessOf(top + y, start_y, start_y + size);
  for (int x = IntMax(0, start_x - left); x < IntMin(width, end_x - left); x++) {
    const int nearness = IntMax(down, NearnessOf(left + x, start_x, end_x));
    if (nearness > 0) Thin(ppu, drawn[x], nearness, pixels + x * 4);
  }
}
