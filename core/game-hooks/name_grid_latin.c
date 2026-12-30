/* @layer core-game-hooks @kind native */
// The French, Canadian and German name grid. See name_grid_latin.h.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "src/select_file.h"

enum {
  kCells = 0x80,
  kTileNone = 0xa9,
  kTileBack = 0xbf,
  kTileForward = 0x84,
  kTileEnd = 0x8a,
  kUsNone = 0x59,
  kUsBack = 0x5a,
  kUsForward = 0x44,
  kUsEnd = 0x6f,
  kBoxes = 6,
};

static const uint8 *Grid(void) {
  bool set_grid = LanguageScreens_PieceOn(kLangGfx_Menus) && g_language_screens.length[kLangTbl_NameGrid] == kCells;
  return set_grid ? (const uint8 *)g_language_screens.table[kLangTbl_NameGrid] : NULL;
}

static bool Has(const uint8 *grid, uint8 cell) {
  return memchr(grid, cell, kCells) != NULL;
}

bool NameGridLatin_On(void) {
  const uint8 *grid = Grid();
  return grid != NULL && Has(grid, kTileNone) && Has(grid, kTileEnd) && !Has(grid, kUsNone);
}

int NameGridLatin_EndCell(void) {
  const uint8 *grid = NameGridLatin_On() ? Grid() : NULL;
  const uint8 *end = grid != NULL ? (const uint8 *)memchr(grid, kTileEnd, kCells) : NULL;
  return end != NULL ? (int)(end - grid) : -1;
}

static void TypeLetter(uint8 tile) {
  WORD(g_zenv.sram[selectfile_var4 * 2 + attract_legend_ctr + kSrmOffs_Name]) = tile;
  NameFile_DrawSelectedCharacter(selectfile_var4, tile);
  if (++selectfile_var4 == kBoxes)
    selectfile_var4 = 0;
}

bool NameGridLatin_Letter(uint8 *cell) {
  if (!NameGridLatin_On())
    return false;
  switch (*cell) {
    case kTileNone: *cell = kUsNone; return false;
    case kTileBack: *cell = kUsBack; return false;
    case kTileForward: *cell = kUsForward; return false;
    case kTileEnd: *cell = kUsEnd; return false;
    default: return true;
  }
}

bool GameHook_NameFileTileCell(uint8 *cell) {
  if (!NameGridLatin_Letter(cell))
    return false;
  TypeLetter(*cell);
  return true;
}
