/* @layer core-game-hooks @kind native */
// The witch's helper of the second cartridge: a head and one of two bodies, 16 by 16 pixels each. The
// cartridge keeps them in sprite memory the original does not have. Here they lie over the first tiles
// of the second sheet, which nothing in the potion shop draws from, and are written again every frame,
// so a sheet upload cannot wipe them.
#include "changed_pictures.h"

#include <string.h>

#include "gba_alttp_internal.h"
#include "handheld.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kPictureEntry = 0,
  kColumns = 6,
  kRows = 2,
  kTileBytes = 32,
  kTileWords = 16,
  kTileRow = 16,
  kRowBytes = kColumns * kTileBytes,
  kFirstTile = 0x40,
  kSecondSpritePage = 0x5000,
  kParts = 2,
};

static const DrawMultipleData kHelper[2][kParts] = {
  {{0, 4, 0x0c42, 2}, {0, -8, 0x0c40, 2}},
  {{0, 4, 0x0c44, 2}, {0, -8, 0x0c40, 2}},
};

bool GameHook_DrawWitchHelper(int k) {
  if (!Handheld(kHandheld_NewWitchHelper))
    return false;
  MemBlk tiles = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetChangedPictures), kPictureEntry);
  if (tiles.size < kRows * kRowBytes)
    return false;
  for (int row = 0; row < kRows; row++)
    memcpy(&g_zenv.vram[kSecondSpritePage + (kFirstTile + row * kTileRow) * kTileWords], tiles.ptr + row * kRowBytes, kRowBytes);
  PrepOamCoordsRet info;
  Sprite_DrawMultiplePlayerDeferred(k, kHelper[sprite_graphics[k] & 1], kParts, &info);
  return true;
}
