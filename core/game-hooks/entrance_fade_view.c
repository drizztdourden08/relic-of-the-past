/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

// ─── The Entrance That Fades In On BG1 ───
//
// The medallion entrance on screen 0x47 (Overworld_AnimateEntrance_TurtleRock) opens in two layers. The
// game writes the open doorway into the map at once, but sends its tiles to BG1, which it has blanked
// and scrolled with BG2, and fades them in over the closed rock that BG2's tilemap still shows. The
// doorway reaches BG2's tilemap only when the fade is over.
//
// A wide view draws BG2 from the map, so the closed rock was gone the frame the fade began. The camera
// lock also moves BG2 alone, so the doorway faded in beside its place.
//
// During the fade BG2's tilemap is the record of what the layer shows, so the block is copied from it
// over the tiles the map gave, and BG1 takes the lock's shift as well. The screen is a one-screen area,
// and the game redraws tilemap strips while scrolling in the larger areas only, so its whole map stays
// in the tilemap wherever the camera rests.

enum {
  kFadeScreen = 0x47,
  kFadeEntrance = 4,       // trigger_special_entrance while this entrance opens
  kFadeFirstStep = 6,      // subsubmodule_index once the doorway's tiles are on BG1
  kFadeLastStep = 7,       // the step that ends by writing the doorway to BG2
  kBlockMapOffset = 0x99e, // OverworldEntrance_DrawManyTR: the block's first cell in the map, in bytes
  kBlockCells = 4,         // cells per side, each 2x2 tiles
  kMapRowBytes = 0x80,
  kMapCellBytes = 2,
  kTilemapRowWords = 0x20,
  kVramMask = 0x7fff,
  kScrollRegisterMask = 0x3ff,
};

static bool FadeRuns(void) {
  return (enhanced_features0 & kFeatures0_WidescreenVisualFixes)
      && main_module_index == MODULE_OVERWORLD && BYTE(overworld_screen_index) == kFadeScreen
      && trigger_special_entrance == kFadeEntrance
      && subsubmodule_index >= kFadeFirstStep && subsubmodule_index <= kFadeLastStep;
}

static void CopyBlockFromTilemap(Ppu *ppu) {
  BgLayer *bg = &ppu->bgLayer[1];
  if (!bg->useWorld)
    return;
  for (int cell = 0; cell < kBlockCells * kBlockCells; cell++) {
    int pos = kBlockMapOffset + (cell / kBlockCells) * kMapRowBytes + (cell % kBlockCells) * kMapCellBytes;
    // A byte offset in the map is also the cell's place in tiles: two bytes and two tiles per cell.
    int tx = pos % kMapRowBytes, ty = pos / kMapRowBytes * 2;
    if (tx + 1 >= bg->worldW || ty + 1 >= bg->worldH)
      continue;
    int src = bg->tilemapAdr + Overworld_FindMap16VRAMAddress((uint16)pos);
    uint16 *dst = bg->world + (size_t)ty * bg->worldW + tx;
    dst[0] = ppu->vram[src & kVramMask];
    dst[1] = ppu->vram[(src + 1) & kVramMask];
    dst[bg->worldW] = ppu->vram[(src + kTilemapRowWords) & kVramMask];
    dst[bg->worldW + 1] = ppu->vram[(src + kTilemapRowWords + 1) & kVramMask];
  }
}

// Render-only: the next NMI writes BG1's scroll registers again from the copies the game keeps.
static void ShiftBg1WithLock(Ppu *ppu) {
  if (!ppu->cameraLockShiftX && !ppu->cameraLockShiftY)
    return;
  ppu->bgLayer[0].hScroll = (BG1HOFS_copy - ppu->cameraLockShiftX) & kScrollRegisterMask;
  ppu->bgLayer[0].vScroll = (BG1VOFS_copy - ppu->cameraLockShiftY) & kScrollRegisterMask;
}

void GameHook_EntranceFadeView(void) {
  if (!FadeRuns())
    return;
  CopyBlockFromTilemap(g_zenv.ppu);
  ShiftBg1WithLock(g_zenv.ppu);
}
