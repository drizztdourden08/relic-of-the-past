/* @layer core-game-hooks @kind native */
// Outdoors the game can keep the picture inside the area in play. It measures that by the room the figures have past
// the frame, and the fluid world widens that room. So the lock is measured again here, by the picture itself.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

static bool LocksPicture(void) {
  return !player_is_indoors && ((enhanced_features0 & kFeatures0_CameraLockToViewport) || (Fluid_On(kFluid_Land) && overworld_screen_index >= 0x80));
}

static int Inside(int camera, int start, int end, int before, int after) {
  if (before + after > end - start) return (start + end) / 2;
  return clampi(camera, start + before, end - after);
}

// Where the picture stands when nothing of the fluid world moves it.
void Fluid_RestingPlace(int *x, int *y) {
  *x = BG2HOFS_copy2, *y = BG2VOFS_copy2;
  if (!LocksPicture()) return;
  int wide = g_zenv.ppu->extraLeftRight, tall = g_zenv.ppu->extraTopBottom;
  *x = Inside(*x, ow_scroll_vars0.xstart, ow_scroll_vars0.xend, wide, wide);
  *y = Inside(*y, ow_scroll_vars0.ystart, ow_scroll_vars0.yend, tall, tall ? tall : (g_config.extend_y ? 16 : 0));
}

void Fluid_LockToPicture(int *left, int *right, int *top, int *bottom) {
  if (!LocksPicture()) return;
  int x, y;
  Fluid_RestingPlace(&x, &y);
  g_zenv.ppu->cameraLockShiftX = (int)BG2HOFS_copy2 - x, g_zenv.ppu->cameraLockShiftY = (int)BG2VOFS_copy2 - y;
  g_zenv.ppu->shiftsUpperLayer = true;
  *left = x - ow_scroll_vars0.xstart, *right = ow_scroll_vars0.xend - x;
  *top = IntMax(0, y - ow_scroll_vars0.ystart), *bottom = ow_scroll_vars0.yend - y;
}

// On its way into an area beside the map the picture ends where the area does, as it will at rest.
void Fluid_EndWithArea(int x, int y, int *left, int *right, int *top, int *bottom) {
  *left = clampi(x - ow_scroll_vars0.xstart, 0, *left), *right = clampi(ow_scroll_vars0.xend - x, 0, *right);
  if (Fluid_IsCovered()) return;  // the old place needs every row
  *top = clampi(y - ow_scroll_vars0.ystart, 0, *top), *bottom = clampi(ow_scroll_vars0.yend - y, 0, *bottom);
}
