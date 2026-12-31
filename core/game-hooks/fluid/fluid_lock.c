/* @layer core-game-hooks @kind native */
// Outdoors the game can keep the picture inside the area in play. It measures that by the room the figures have past
// the frame, and the fluid world widens that room. So the lock is measured again here, by the picture itself.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

static int Inside(int camera, int start, int end, int budget) {
  const int inset = IntMin(budget, (end - start) / 2);
  return inset <= 0 ? camera : clampi(camera, start + inset, end - inset);
}

// Where the picture stands when nothing of the fluid world moves it.
void Fluid_RestingPlace(int *x, int *y) {
  *x = BG2HOFS_copy2, *y = BG2VOFS_copy2;
  if (player_is_indoors || !(enhanced_features0 & kFeatures0_CameraLockToViewport)) return;
  *x = Inside(*x, ow_scroll_vars0.xstart, ow_scroll_vars0.xend, g_zenv.ppu->extraLeftRight);
  *y = Inside(*y, ow_scroll_vars0.ystart, ow_scroll_vars0.yend, g_zenv.ppu->extraTopBottom);
}

void Fluid_LockToPicture(int *left, int *right, int *top, int *bottom) {
  if (player_is_indoors || !(enhanced_features0 & kFeatures0_CameraLockToViewport)) return;
  int x, y;
  Fluid_RestingPlace(&x, &y);
  g_zenv.ppu->cameraLockShiftX = (int)BG2HOFS_copy2 - x, g_zenv.ppu->cameraLockShiftY = (int)BG2VOFS_copy2 - y;
  *left = x - ow_scroll_vars0.xstart, *right = ow_scroll_vars0.xend - x;
  *top = IntMax(0, y - ow_scroll_vars0.ystart), *bottom = ow_scroll_vars0.yend - y;
}
