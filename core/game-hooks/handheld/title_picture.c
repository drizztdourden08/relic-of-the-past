/* @layer core-game-hooks @kind native */
// The title keeps its own steps, its fades and its landscape. Only while a picture is drawn, the tiles, the
// cells and the colours of the logo and of the sword are exchanged for those of the cartridge, and a line
// is added below them. Everything goes back after the draw, so the game never sees any of it.
#include "handheld.h"
#include "title_picture.h"

#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"
#include "snes/ppu.h"

enum {
  kSide = 32,
  kMapWords = kSide * kSide * 4,
  kLogoTop = 9,
  kLogoRows = 10,
  kLogoLeft = 1,  // the cartridge scrolls its picture one column to the left
  kLogoCells = kLogoRows * kSide,
  kSecondRow = 0x8000,
  kTileWords = 16,
  kPieceTiles = 4,
  kSwordPieces = 8,
  kLinePieces = 6,
  kOwnTiles = 512,  // tiles of the picture layers before the sprites' part of video memory
  kTileMask = 0x3ff,
  kColors = 16,
  kLogoColors = 6 * kColors,
  kSwordColors = 128,
  kLineColors = 128 + 7 * kColors,
  kBrightest = 31,
  kWingTile = 0x20,
  kLineTile = 0xc0,
  kLineFlags = 0x2f,
  kLineX = 80,
  kLineY = 158,
  kPiece = 16,
  kHiddenFrom = 0xe0,
  kSprites = 128,
  kFirstStep = 5,  // the title's pictures are loaded
  kReadyStep = 8,
  kBlinkBit = 0x20,
  kSpriteWords = (kPieceTiles * kTileWords),
};

typedef struct TitleRecord {
  uint16 colors[4][kColors];
  uint16 cells[kLogoCells];
  uint16 sword[kSwordPieces][kPieceTiles][kTileWords];
  uint16 line[kLinePieces][kPieceTiles][kTileWords];
  uint16 logo[][kTileWords];
} TitleRecord;

static uint16 g_vram[0x8000], g_cgram[256], g_oam[0x110];
static bool g_changed;

static const TitleRecord *Record(int *logo_tiles) {
  if (!Handheld(kHandheld_HandheldTitle) || !GbaAlttp_IsAvailable())
    return NULL;
  if (main_module_index != MODULE_INTRO || submodule_index < kFirstStep || g_zenv.ppu->mode != 1)
    return NULL;
  MemBlk block = GbaAlttpAsset(kGbaAssetTitle);
  if (block.size <= sizeof(TitleRecord))
    return NULL;
  *logo_tiles = (int)((block.size - sizeof(TitleRecord)) / (kTileWords * sizeof(uint16)));
  return (const TitleRecord *)block.ptr;
}

// The title comes up from black one step a frame. The step it is at is the brightest part of the row.
static int BrightnessOf(const uint16 *row) {
  int most = 0;
  for (int i = 1; i < kColors; i++)
    for (int part = 0; part < 15; part += 5) most = IntMax(most, row[i] >> part & kBrightest);
  return most;
}

static void PutColors(uint16 *row, const uint16 *colors, int limit) {
  for (int i = 1; i < kColors; i++) {
    uint16 color = 0;
    for (int part = 0; part < 15; part += 5) color |= (uint16)(IntMin(colors[i] >> part & kBrightest, limit) << part);
    row[i] = color;
  }
}

// Tiles neither the logo nor the landscape has a cell for.
static int FreeTiles(const Ppu *ppu, uint16 *free_tiles, int wanted) {
  bool used[kOwnTiles] = {false};
  for (int layer = 0; layer < 2; layer++)
    for (int i = 0; i < kSide * kSide; i++) {
      int tile = ppu->vram[(ppu->bgLayer[layer].tilemapAdr + i) & 0x7fff] & kTileMask;
      if (tile < kOwnTiles) used[tile] = true;
    }
  int count = 0;
  for (int tile = 0; tile < kOwnTiles && count < wanted; tile++)
    if (!used[tile]) free_tiles[count++] = (uint16)tile;
  return count;
}

static bool PutLogo(Ppu *ppu, const TitleRecord *record, int tiles) {
  uint16 place[kOwnTiles];
  if (tiles > kOwnTiles || FreeTiles(ppu, place, tiles) < tiles)
    return false;
  const BgLayer *layer = &ppu->bgLayer[0];
  for (int i = 0; i < tiles; i++)
    memcpy(&ppu->vram[(layer->tileAdr + place[i] * kTileWords) & 0x7fff], record->logo[i], sizeof(record->logo[i]));
  uint16 blank = place[record->cells[0] & kTileMask];
  for (int i = 0; i < kSide * kSide; i++) ppu->vram[(layer->tilemapAdr + i) & 0x7fff] = blank;
  for (int i = kLogoLeft; i < kLogoCells; i++) {
    uint16 cell = record->cells[i];
    uint16 row = (uint16)((kLogoColors / kColors + (cell & kSecondRow ? 1 : 0)) << 10);
    ppu->vram[(layer->tilemapAdr + kLogoTop * kSide + i - kLogoLeft) & 0x7fff] = place[cell & kTileMask] | row;
  }
  return true;
}

static void PutPiece(Ppu *ppu, int tile, const uint16 (*piece)[kTileWords]) {
  for (int i = 0; i < kPieceTiles; i++) {
    int at = ppu->objTileAdr2 + (tile + (i & 1) + (i >> 1) * 16) * kTileWords;
    if (piece != NULL) memcpy(&ppu->vram[at & 0x7fff], piece[i], kTileWords * sizeof(uint16));
    else memset(&ppu->vram[at & 0x7fff], 0, kTileWords * sizeof(uint16));
  }
}

static void PutSword(Ppu *ppu, const TitleRecord *record) {
  for (int i = 0; i < kSwordPieces; i++) PutPiece(ppu, i * 2, record->sword[i]);
  for (int i = 0; i < 2; i++) PutPiece(ppu, kWingTile + i * 2, NULL);
}

static void PutLine(Ppu *ppu, const TitleRecord *record) {
  if (submodule_index < kReadyStep || (frame_counter & kBlinkBit))
    return;
  for (int slot = kSprites - 1, i = 0; slot >= 0 && i < kLinePieces; slot--) {
    if (ppu->oam[slot * 2] >> 8 < kHiddenFrom)
      continue;
    PutPiece(ppu, kLineTile + i * 2, record->line[i]);
    ppu->oam[slot * 2] = (uint16)((kLineX + i * kPiece) | kLineY << 8);
    ppu->oam[slot * 2 + 1] = (uint16)((kLineTile + i * 2) | kLineFlags << 8);
    int shift = (slot & 7) * 2;
    ppu->oam[0x100 + (slot >> 3)] = (uint16)((ppu->oam[0x100 + (slot >> 3)] & ~(3 << shift)) | 2 << shift);
    i++;
  }
}

void GameHook_TitlePictureBegin(struct Ppu *ppu) {
  int logo_tiles = 0;
  const TitleRecord *record = Record(&logo_tiles);
  if (record == NULL)
    return;
  memcpy(g_vram, ppu->vram, sizeof(g_vram));
  memcpy(g_cgram, ppu->cgram, sizeof(g_cgram));
  memcpy(g_oam, ppu->oam, sizeof(g_oam));
  g_changed = true;
  int light = BrightnessOf(&g_cgram[kLogoColors]);
  if (PutLogo(ppu, record, logo_tiles)) {
    PutColors(&ppu->cgram[kLogoColors], record->colors[0], light);
    PutColors(&ppu->cgram[kLogoColors + kColors], record->colors[1], light);
  }
  PutSword(ppu, record);
  PutColors(&ppu->cgram[kSwordColors], record->colors[2], BrightnessOf(&g_cgram[kSwordColors]));
  PutLine(ppu, record);
  PutColors(&ppu->cgram[kLineColors], record->colors[3], kBrightest);
}

void GameHook_TitlePictureEnd(struct Ppu *ppu) {
  if (!g_changed)
    return;
  memcpy(ppu->vram, g_vram, sizeof(g_vram));
  memcpy(ppu->cgram, g_cgram, sizeof(g_cgram));
  memcpy(ppu->oam, g_oam, sizeof(g_oam));
  g_changed = false;
}
