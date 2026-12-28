/* @layer core-game-hooks @kind native */
// The sprite pack table the host pushes (sprite_replace_table.c), and the bank colors made from it
// (sprite_replace_palette.c). Private to the sprite_replace files.
#ifndef GAME_HOOKS_SPRITE_REPLACE_TABLE_H
#define GAME_HOOKS_SPRITE_REPLACE_TABLE_H

#include "src/types.h"

enum {
  // The sheet number that stands for the first sprite page (chars 0x000-0x0ff), whose tiles the game
  // streams in; there the tile is the char's low byte. Any other sheet is one of the four loaded
  // sheets of the second page, 64 tiles each.
  kReplaceSheet_FirstPage = 0xff,
  // Palette row flag: the colors take part in the game's fades and flashes.
  kReplacePalette_FollowsGame = 1,
  // Targets one cast member can stand for at once (the uncle and the priest share a sprite type).
  kReplaceGroupTargets = 8,
};

bool ReplaceTable_Loaded(void);
// Fills |targets| with the targets cast by (|kind|, |id|) here and now; |subtype| is the sprite's
// variant, or 0xff. Returns how many.
int ReplaceTable_Cast(int kind, int id, int subtype, uint8 *targets, int max);
// The pack cell for tile |tile| of sheet |sheet| among |targets|, as sixteen words laid out like VRAM,
// or NULL. |target_out| receives the target it belongs to.
const uint16 *ReplaceTable_Cell(int sheet, int tile, const uint8 *targets, int count, uint8 *target_out);
// The pack colors of |target| for sprite row |row|: sixteen words, the first unused; or NULL.
const uint16 *ReplaceTable_Palette(int target, int row, uint8 *flags_out);

// Writes the sixteen colors of a bank: the pack colors |pack|, carried through whatever the game is
// doing to sprite row |row| of |cgram| right now when |follows| is set.
void ReplacePalette_Fill(uint16 *bank, const uint16 *pack, int row, bool follows, const uint16 *cgram);

// Drops every tag (sprite_replace.c); called when the table changes.
void SpriteReplace_Reset(void);

#endif  // GAME_HOOKS_SPRITE_REPLACE_TABLE_H
