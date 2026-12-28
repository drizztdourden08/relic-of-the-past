/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "snes/dma.h"
#include "snes/snes_regs.h"

// ─── The Mirror Warp's Wave In A Tall View ───
//
// The mirror warp moves both background layers sideways through a table of 240 scroll values, one per line
// of the original screen. The wave sits in the even entries and the odd ones keep the camera's own scroll,
// so every other line moves.
//
// A tall view starts the table on the row after its top budget. That is where the picture sits until the
// camera lock moves the scene up or down at the edge of an area; the wave then ran beside the scene by the
// lock's shift, up to a whole budget. The rows above the picture and the ones past the last entry had no line
// of their own either and stood still, with a step where the waving picture met them.
//
// Here each row reads its own entry. The table starts on the row the picture is on, and the rows outside it
// repeat the nearest pair of entries, which carries the wave and its every other line to the edge of the view.

enum { kWaveLines = 240 };

static bool MirrorWaveDraws(void) {
  const DmaChannel *channel = g_zenv.dma->channel;
  return HDMAEN_copy == 0xc0 && channel[6].bAdr == (uint8)BG1HOFS && channel[7].bAdr == (uint8)BG2HOFS;
}

static int WaveLineOfRow(int row) {
  int line = row - (g_zenv.ppu->extraTopBottom + g_zenv.ppu->cameraLockShiftY);
  if (line < 0)
    return line & 1;
  return line < kWaveLines ? line : kWaveLines - 2 + (line & 1);
}

void GameHook_MirrorWaveRow(int row) {
  bool moved = GameHook_HdmaWaitsForPicture() || g_zenv.ppu->cameraLockShiftY != 0;
  if (!moved || !MirrorWaveDraws())
    return;
  uint16 scroll = hdma_table_dynamic[WaveLineOfRow(row)];
  zelda_ppu_write(BG1HOFS, scroll);
  zelda_ppu_write(BG1HOFS, scroll >> 8);
  zelda_ppu_write(BG2HOFS, scroll);
  zelda_ppu_write(BG2HOFS, scroll >> 8);
}
