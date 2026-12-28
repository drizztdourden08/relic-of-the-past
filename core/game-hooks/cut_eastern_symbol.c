/* @layer core-game-hooks @kind native */
// The Eastern Palace symbol of the Japanese game (kCutContent_EasternSymbol).
//
// Background sheets 25 and 26 are the Eastern Palace wall sheets. The Japanese cartridge's copies
// differ from the others in one 8x8 tile, number 40, which the palace mirrors into its wall symbol.
// The sheets are not shipped: they come from the host's Japanese graphics pack, read from the
// player's own Japanese cartridge at import (ja_graphics.c keeps every pack sheet, whatever option
// asks for it).
//
// With the option on and the pack loaded, the sheet lookup answers those two sheets from the pack.
// The swap shows at the next load of the tileset. With the option off, Vanilla Safe on, or no pack,
// the lookup goes on to the baked sheet as before. A language set's own sheet override is asked
// first and still wins during its screen's load.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kBgSheetAsset = 65,  // kBgGfx
  kBgSheetKind = 1,    // the pack's background sheets
  kFirstSheet = 25,
  kLastSheet = 26,
};

// The sheet lookup (emscripten_io.c, FindInAssetArray): true with |out| set to the pack's copy of
// background sheet |idx|, false for every other sheet and whenever the option does not apply.
bool GameHook_EasternSymbolSheet(int asset, int idx, MemBlk *out) {
  if ((enhanced_features4 & kCutContent_EasternSymbol) == 0) return false;
  if (asset != kBgSheetAsset || idx < kFirstSheet || idx > kLastSheet) return false;
  uint32 size = 0;
  const uint8 *sheet = JaGraphics_PackSheet(kBgSheetKind, idx, &size);
  if (sheet == NULL) return false;
  *out = (MemBlk){sheet, size};
  return true;
}
