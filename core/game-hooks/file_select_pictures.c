/* @layer core-game-hooks @kind native */
// The heroes of the three files and the fairy as small pictures for the host's file select, put together from
// the sprite tiles and colours the game has loaded for its own. The places are those of
// SelectFile_Func5_DrawOams and FileSelect_DrawFairy. See file_select_host.h.
#include "game_hooks_internal.h"
#include "handheld/file_run.h"
#include "handheld/handheld.h"
#include "src/assets.h"
#include "src/load_gfx.h"

enum {
  kSide = 32,
  kFiles = 3,
  kFileBytes = 0x500,
  kPicture_Fairy = 3,
  kPicture_Ground = 5,
  kGroundWidth = 256,
  kGroundHeight = 224,
  kFairyRow = 7,
  kFairyTile = 0xa8,
  kHeadX = 8,
  kHeadY = 5,
  kRowColors = 16,
  kSpriteColors = 0x80,
  kSheetBase = 0x8000,
  kSheetRow = 0x200,
  kTileBytes = 0x20,
};

static uint8 g_picture[kSide * kSide * 4];
static uint8 g_ground[kGroundWidth * kGroundHeight * 4];

static void WriteColor(uint8 *out, uint16 color) {
  for (int i = 0; i < 3; i++) {
    int part = color >> (i * 5) & 0x1f;
    out[i] = (uint8)(part << 3 | part >> 2);
  }
  out[3] = 255;
}

static int ColorAt(const uint16 *planes, int bit, int y) {
  int low = planes[y] >> bit, high = planes[y + 8] >> bit;
  return (low & 1) | (low >> 8 & 1) << 1 | (high & 1) << 2 | (high >> 8 & 1) << 3;
}

static void PutPixel(int x, int y, uint16 color) {
  if (x >= 0 && y >= 0 && x < kSide && y < kSide) WriteColor(&g_picture[(y * kSide + x) * 4], color);
}

static void PutPlanes(const uint16 *planes, int row, int left, int top, bool mirrored) {
  const Ppu *ppu = g_zenv.ppu;
  for (int i = 0; i < 64; i++) {
    int y = i >> 3, bit = mirrored ? i & 7 : 7 - (i & 7);
    int color = ColorAt(planes, bit, y);
    if (color) PutPixel(left + (i & 7), top + y, ppu->cgram[kSpriteColors + row * kRowColors + color]);
  }
}

static void PutTile(int tile, int row, int left, int top, bool mirrored) {
  const Ppu *ppu = g_zenv.ppu;
  PutPlanes(&ppu->vram[(ppu->objTileAdr1 + tile * 16) & 0x7fff], row, left, top, mirrored);
}

static void PutBlock(int tile, int row, int left, int top, bool mirrored) {
  for (int i = 0; i < 4; i++) {
    int column = i & 1, line = i >> 1;
    PutTile(tile + column + line * 16, row, left + (mirrored ? 1 - column : column) * 8, top + line * 8, mirrored);
  }
}

// A piece of Link straight from his sheet, two tiles by two.
static void PutSheetBlock(uint16 source, int row, int left, int top, bool mirrored) {
  const uint8 *sheet = kLinkGraphics + (source - kSheetBase);
  for (int i = 0; i < 4; i++) {
    int column = i & 1, line = i >> 1;
    const uint16 *planes = (const uint16 *)(sheet + column * kTileBytes + line * kSheetRow);
    PutPlanes(planes, row, left + (mirrored ? 1 - column : column) * 8, top + line * 8, mirrored);
  }
}

static void PutBody(int row, const FileRunStep *step) {
  if (step == NULL) {
    PutBlock(2, row, kHeadX, kHeadY + 8, true);
    PutBlock(0, row, kHeadX, kHeadY, false);
    return;
  }
  PutSheetBlock(step->body, row, kHeadX, kHeadY + 8, step->is_mirrored);
  PutSheetBlock(kFileRun_Head, row, kHeadX, kHeadY + step->bob, false);
}

static void PutHero(int k, const FileRunStep *step) {
  static const uint8 kSwords[4] = {0x85, 0xa1, 0xa1, 0xa1};
  static const uint8 kShields[3] = {0xc4, 0xca, 0xe0};
  const uint8 *file = g_zenv.sram + k * kFileBytes;
  int sword = file[kSrmOffs_Sword], shield = file[kSrmOffs_Shield];
  int body = k * 2, gear = k * 2 + 1;
  int up = step == NULL ? 0 : step->bob;
  PutBody(body, step);
  if (shield >= 1 && shield <= 3) PutBlock(kShields[shield - 1], gear, kHeadX - 5, kHeadY + 10 + up, false);
  if (sword >= 1 && sword <= 4) {
    PutTile(kSwords[sword - 1], gear, kHeadX + 12, kHeadY - 5 + up, true);
    PutTile(kSwords[sword - 1] + 16, gear, kHeadX + 12, kHeadY + 3 + up, true);
  }
}

// The background with the frame and the title plate, as it stands on the first screen, clear where it is empty.
static void PutGround(void) {
  const Ppu *ppu = g_zenv.ppu;
  const BgLayer *layer = &ppu->bgLayer[0];
  memset(g_ground, 0, sizeof(g_ground));
  for (int i = 0; i < kGroundWidth * kGroundHeight; i++) {
    int x = i % kGroundWidth, y = i / kGroundWidth;
    uint16 cell = ppu->vram[(layer->tilemapAdr + (y >> 3) * 32 + (x >> 3)) & 0x7fff];
    const uint16 *planes = &ppu->vram[(layer->tileAdr + (cell & 0x3ff) * 16) & 0x7fff];
    int color = ColorAt(planes, cell & 0x4000 ? x & 7 : 7 - (x & 7), cell & 0x8000 ? 7 - (y & 7) : y & 7);
    if (color) WriteColor(&g_ground[i * 4], ppu->cgram[(cell >> 10 & 7) * kRowColors + color]);
  }
}

// 0 to 2: the hero of that file as the file select has him loaded. 3 and 4: the two pictures of the fairy.
// 5: the ground, 256 by 224; the others are 32 by 32.
EMSCRIPTEN_KEEPALIVE
const uint8 *WasmGetFileSelectPicture(int which) {
  bool on = (enhanced_features2 & kFileSelectHost_Gate) != 0;
  if (!on || which < 0 || which > kPicture_Ground) return NULL;
  if (which == kPicture_Ground) {
    PutGround();
    return g_ground;
  }
  memset(g_picture, 0, sizeof(g_picture));
  if (which < kFiles) PutHero(which, NULL);
  else PutBlock(kFairyTile + (which - kPicture_Fairy) * 2, kFairyRow, 0, 0, true);
  return g_picture;
}

// Link of file |k| in one step of his run, 32 by 32 like the standing one. NULL while he does not run.
EMSCRIPTEN_KEEPALIVE
const uint8 *WasmGetFileSelectRunPicture(int k, int step) {
  bool on = (enhanced_features2 & kFileSelectHost_Gate) != 0 && Handheld(kHandheld_LinkRunsInFileSelect);
  if (!on || (unsigned)k >= kFiles || (unsigned)step >= kFileRun_Steps) return NULL;
  memset(g_picture, 0, sizeof(g_picture));
  PutHero(k, FileRun_Step(step));
  return g_picture;
}

EMSCRIPTEN_KEEPALIVE
int WasmFileSelectRuns(void) {
  return (enhanced_features2 & kFileSelectHost_Gate) != 0 && Handheld(kHandheld_LinkRunsInFileSelect);
}
