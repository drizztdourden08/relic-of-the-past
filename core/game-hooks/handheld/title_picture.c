/* @layer core-game-hooks @kind native */
// The logo, the sword, "Press Start" and the line of the makers of the handheld version on the game's own
// title screen, which keeps its steps, its fades and its landscape. Exchanged for the length of a draw
// (drawn_picture.h).
#include "drawn_picture.h"
#include "handheld.h"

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
  kMakersColors = 128 + 5 * kColors,  // the row of the original's line, which fades
  kBrightest = 31,
  kWingTile = 0x20,
  kLineTile = 0xc0,
  kLineFlags = 0x2f,
  kLineX = 80,
  kLineY = 151,
  kMakersTiles = 14,
  kMakersTile = 0xe0,
  kMakersBlank = kMakersTile + kMakersTiles,
  kMakersX = 72,   // where the cartridge puts the line on the landscape: on the water, one row above its end
  kMakersY = 166,
  kMakersGap = 8,  // the tile that ends the year is followed by a space
  kBandFrom = 176,  // the black band below the landscape, which holds only the original's line
  kPiece = 16,
  kHiddenFrom = 0xe0,
  kSprites = 128,
  kFirstStep = 5,  // the title's pictures are loaded
  kReadyStep = 8,
  kBlinkBit = 0x20,
};

typedef struct TitleRecord {
  uint16 colors[4][kColors];
  uint16 cells[kLogoCells];
  uint16 sword[kSwordPieces][kPieceTiles][kTileWords];
  uint16 line[kLinePieces][kPieceTiles][kTileWords];
  uint16 makers[kMakersTiles][kTileWords];
  uint16 logo[][kTileWords];
} TitleRecord;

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

static void PutSprite(Ppu *ppu, int slot, int x, int y, int tile) {
  int shift = (slot & 7) * 2;
  ppu->oam[slot * 2] = (uint16)(x | y << 8);
  ppu->oam[slot * 2 + 1] = (uint16)(tile | kLineFlags << 8);
  ppu->oam[0x100 + (slot >> 3)] &= (uint16) ~(3 << shift);
}

// The sprites of the original's line carry the cartridge's, which is one letter longer. It comes and goes with it.
static void PutMakers(Ppu *ppu, const TitleRecord *record) {
  int spare = -1, placed = 0;
  for (int slot = 0; slot < kSprites; slot++) {
    int y = ppu->oam[slot * 2] >> 8;
    if (y >= kHiddenFrom) spare = slot;
    if (y < kBandFrom || y >= kHiddenFrom)
      continue;
    bool is_letter = placed < kMakersTiles;
    PutSprite(ppu, slot, kMakersX + placed * 8 + (placed >= kMakersGap ? 8 : 0), kMakersY, is_letter ? kMakersTile + placed : kMakersBlank);
    placed++;
  }
  if (placed == 0)
    return;
  for (; placed < kMakersTiles && spare >= 0; placed++, spare--) {
    while (spare >= 0 && ppu->oam[spare * 2] >> 8 < kHiddenFrom) spare--;
    if (spare >= 0) PutSprite(ppu, spare, kMakersX + placed * 8 + 8, kMakersY, kMakersTile + placed);
  }
  uint16 *tiles = &ppu->vram[(ppu->objTileAdr2 + kMakersTile * kTileWords) & 0x7fff];
  memcpy(tiles, record->makers, sizeof(record->makers));
  memset(tiles + kMakersTiles * kTileWords, 0, kTileWords * sizeof(uint16));
}

void TitlePicture_Draw(struct Ppu *ppu) {
  int logo_tiles = 0;
  const TitleRecord *record = Record(&logo_tiles);
  if (record == NULL)
    return;
  DrawnPicture_Keep(ppu);
  const uint16 *before = DrawnPicture_Colors();
  int light = BrightnessOf(&before[kLogoColors]);
  if (PutLogo(ppu, record, logo_tiles)) {
    PutColors(&ppu->cgram[kLogoColors], record->colors[0], light);
    PutColors(&ppu->cgram[kLogoColors + kColors], record->colors[1], light);
  }
  PutSword(ppu, record);
  PutColors(&ppu->cgram[kSwordColors], record->colors[2], BrightnessOf(&before[kSwordColors]));
  PutMakers(ppu, record);
  PutLine(ppu, record);
  PutColors(&ppu->cgram[kLineColors], record->colors[3], BrightnessOf(&before[kMakersColors]));
}
