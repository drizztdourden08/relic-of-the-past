/* @layer core-game-hooks @kind native */
#include "drawn_picture.h"

#include "game_hooks_internal.h"
#include "snes/ppu.h"

static uint16 g_vram[0x8000], g_colors[256], g_sprites[0x110];
static bool g_kept;

void DrawnPicture_Keep(const struct Ppu *ppu) {
  memcpy(g_vram, ppu->vram, sizeof(g_vram));
  memcpy(g_colors, ppu->cgram, sizeof(g_colors));
  memcpy(g_sprites, ppu->oam, sizeof(g_sprites));
  g_kept = true;
}

const uint16 *DrawnPicture_Colors(void) {
  return g_colors;
}

void GameHook_DrawnPictureBegin(struct Ppu *ppu) {
  TitlePicture_Draw(ppu);
  MenuWords_Draw(ppu);
}

void GameHook_DrawnPictureEnd(struct Ppu *ppu) {
  if (!g_kept)
    return;
  memcpy(ppu->vram, g_vram, sizeof(g_vram));
  memcpy(ppu->cgram, g_colors, sizeof(g_colors));
  memcpy(ppu->oam, g_sprites, sizeof(g_sprites));
  g_kept = false;
}
