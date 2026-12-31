/* @layer core-game-hooks @kind native */
#include "changed_pictures.h"

#include <string.h>

#include "gba_alttp_internal.h"
#include "handheld.h"

enum {
  kSymbolEntry = 1,
  kFirstSheet = 25,
  kSheets = 2,
  kSymbolTile = 40,
  kTileBytes = 24,
};

void GameHook_ChangeBgSheet(uint8 *dst, int sheet) {
  int at = sheet - kFirstSheet;
  if (at < 0 || at >= kSheets || !Handheld(kHandheld_EasternFloor))
    return;
  MemBlk symbol = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetChangedPictures), kSymbolEntry);
  if (symbol.size >= kSheets * kTileBytes)
    memcpy(dst + kSymbolTile * kTileBytes, symbol.ptr + at * kTileBytes, kTileBytes);
}
