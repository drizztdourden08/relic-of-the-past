/* @layer core-game-hooks @kind native */
// The Japanese file select layout with another language's words (ja_layout_words.c). Included from game_hooks.h.
//
// The Japanese layout's own tables name kana, so they fit a Japanese set only. For any other set the host
// builds the same tables again: the frames of the Japanese cartridge (from the graphics pack), the words and
// letters of the set's own US-layout screens, in the tiles of the set's own tilemap font. Two banks are held:
// the words of the set, and the English ones for a set whose File Select Screens piece (kLangGfx_Menus) is off.
//
// What differs from a Japanese set's tables:
//   - the header stripes of the two copy tables may be longer than seven words; everything after them moves by
//     as much (language_ja_file_draw.c reads the length from the first stripe);
//   - the name grid holds a letter as its upper tile number. The tiles of lower halves (bit 4) are never
//     letters, so four of them stand for the empty cell, back, forward and End.
// A letter is stored in the name as a US name entry stores it, its tile number with no mark.
// Gate: kJaGfx_FileSelect (the latched layout is the Japanese one) and the graphics pack. Off, nothing is read.
#pragma once
#include "src/types.h"

enum { kJaWords_Set,
       kJaWords_English,
       kJaWords_Banks };

enum { kJaWordsCell_None = 0x10,
       kJaWordsCell_Back = 0x11,
       kJaWordsCell_Forward = 0x12,
       kJaWordsCell_End = 0x13 };

// The latched layout is the Japanese one, the set brings no Japanese screens of its own, and a full bank is there.
bool JaLayoutWords_Ready(void);

// The current file select screen runs the Japanese layout from a bank.
bool JaLayoutWords_On(void);

// Select file table |id| (kLangTbl_SelectFileFunc3 to kLangTbl_NameGrid) of the bank in use and its byte length,
// NULL for any other table and while no bank is in use.
const void *JaLayoutWords_Table(int id, int *len);

// The menu tilemap for asset slot |slot| (6 to 9, language_screens_assets.c) of the bank in use, NULL as above.
const uint8 *JaLayoutWords_Tilemap(int slot, uint32 *size);
