/* @layer core-game-hooks @kind native */
// The name grid of the French, Canadian and German cartridges (name_grid_latin.c). Included from game_hooks.h.
//
// Their grid (kLangTbl_NameGrid) holds a letter as its tile number, where the US one holds a glyph number that
// the name entry turns into a tile, and its own numbers for the empty cell, back, forward and End. Read as US
// cells they typed other letters and End did nothing.
// Gate: kLangGfx_Menus with such a grid. With the US grid every hook leaves the game as it is.
#pragma once
#include "src/types.h"

// Whether the active grid holds tile numbers.
bool NameGridLatin_On(void);

// The first End cell of the active tile grid, -1 when it has none.
int NameGridLatin_EndCell(void);

// True for a letter of a tile grid. Any other cell becomes the US number of what it does.
bool NameGridLatin_Letter(uint8 *cell);

// select_file.c NameFile_DoTheNaming, on a press, with the cell under the cursor. A letter of a tile grid is
// typed here (true, the frame is done). Any other cell goes back to the game as the US number (false).
bool GameHook_NameFileTileCell(uint8 *cell);
