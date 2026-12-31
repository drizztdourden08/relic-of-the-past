/* @layer core-game-hooks @kind native */
// The original picture, 256 by 224 dots with nothing beside it, does not measure its sides
// (ConfigurePpuSideSpace, zelda_rtl.c). After a wider or a taller view the measure of that view would stay:
// the columns past the picture were then drawn before the start of the buffer, which holds no such columns
// any more. Here the measure is what it is in a core that never had another view.
#include "game_hooks_internal.h"

void GameHook_OriginalView(struct Ppu *ppu) {
  PpuSetExtraSideSpace(ppu, 0, 0, 0, 0);
  ppu->cameraLockShiftX = ppu->cameraLockShiftY = 0;
  ppu->bgLayer[0].useWorld = ppu->bgLayer[1].useWorld = false;
  g_camera_lock_shift_x = g_camera_lock_shift_y = 0;
  g_render_extra_left = g_render_extra_right = 0;
  g_render_extra_top = g_render_extra_bottom = 0;
}
