/* @layer core-game-hooks @kind native */
// The heroes of the three files and the fairy as small pictures for the host's file select, put together from
// the sprite tiles and colours the game has loaded for its own. The places are those of
// SelectFile_Func5_DrawOams and FileSelect_DrawFairy. See file_select_host.h.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"

enum {
  kSide = 32,
  kFiles = 3,
  kFileBytes = 0x500,
  kPicture_Fairy = 3,
  kPictures = 5,
  kFairyRow = 7,
  kFairyTile = 0xa8,
  kHeadX = 8,
  kHeadY = 5,
  kRowColors = 16,
  kSpriteColors = 0x80,
};

static uint8 g_picture[kSide * kSide * 4];

static void PutPixel(int x, int y, uint16 color) {
  if (x < 0 || y < 0 || x >= kSide || y >= kSide) return;
  uint8 *out = &g_picture[(y * kSide + x) * 4];
  for (int i = 0; i < 3; i++) {
    int part = color >> (i * 5) & 0x1f;
    out[i] = (uint8)(part << 3 | part >> 2);
  }
  out[3] = 255;
}

static void PutTile(int tile, int row, int left, int top, bool mirrored) {
  const Ppu *ppu = g_zenv.ppu;
  const uint16 *planes = &ppu->vram[(ppu->objTileAdr1 + tile * 16) & 0x7fff];
  for (int i = 0; i < 64; i++) {
    int y = i >> 3, bit = mirrored ? i & 7 : 7 - (i & 7);
    int low = planes[y] >> bit, high = planes[y + 8] >> bit;
    int color = (low & 1) | (low >> 8 & 1) << 1 | (high & 1) << 2 | (high >> 8 & 1) << 3;
    if (color) PutPixel(left + (i & 7), top + y, ppu->cgram[kSpriteColors + row * kRowColors + color]);
  }
}

static void PutBlock(int tile, int row, int left, int top, bool mirrored) {
  for (int i = 0; i < 4; i++) {
    int column = i & 1, line = i >> 1;
    PutTile(tile + column + line * 16, row, left + (mirrored ? 1 - column : column) * 8, top + line * 8, mirrored);
  }
}

static void PutHero(int k) {
  static const uint8 kSwords[4] = {0x85, 0xa1, 0xa1, 0xa1};
  static const uint8 kShields[3] = {0xc4, 0xca, 0xe0};
  const uint8 *file = g_zenv.sram + k * kFileBytes;
  int sword = file[kSrmOffs_Sword], shield = file[kSrmOffs_Shield];
  int body = k * 2, gear = k * 2 + 1;
  PutBlock(2, body, kHeadX, kHeadY + 8, true);
  PutBlock(0, body, kHeadX, kHeadY, false);
  if (shield >= 1 && shield <= 3) PutBlock(kShields[shield - 1], gear, kHeadX - 5, kHeadY + 10, false);
  if (sword >= 1 && sword <= 4) {
    PutTile(kSwords[sword - 1], gear, kHeadX + 12, kHeadY - 5, false);
    PutTile(kSwords[sword - 1] + 16, gear, kHeadX + 12, kHeadY + 3, false);
  }
}

// 0 to 2: the hero of that file as the file select has him loaded. 3 and 4: the two pictures of the fairy.
EMSCRIPTEN_KEEPALIVE
const uint8 *WasmGetFileSelectPicture(int which) {
  bool on = (enhanced_features2 & kFileSelectHost_Gate) != 0;
  if (!on || which < 0 || which >= kPictures) return NULL;
  memset(g_picture, 0, sizeof(g_picture));
  if (which < kFiles) PutHero(which);
  else PutBlock(kFairyTile + (which - kPicture_Fairy) * 2, kFairyRow, 0, 0, false);
  return g_picture;
}
