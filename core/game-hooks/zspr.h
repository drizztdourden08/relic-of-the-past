/* @layer core-game-hooks @kind native */
// A player sheet in the community ZSPR format, read into its parts (zspr.c).
#ifndef GAME_HOOKS_ZSPR_H
#define GAME_HOOKS_ZSPR_H

#include "src/types.h"
#include <stddef.h>

enum {
  kZspr_SheetBytes = 0x7000,   // 4bpp player tiles
  kZspr_ColorsPerOutfit = 15,  // pixel indices 1-15; index 0 is transparent and has no stored entry
  kZspr_Outfits = 4,           // a ZSPR carries green/blue/red/bunny, but not the electro palette
};

typedef struct ZsprSheet {
  const uint8 *tiles;  // kZspr_SheetBytes, inside the file handed in
  // False for a sheet that ships pixels only; the two color blocks are then unset.
  bool has_palette;
  // The sheet's outfits, indexed the way the armor asset is, and the glove colors: its own or the game's.
  uint16 outfits[kZspr_Outfits * kZspr_ColorsPerOutfit];
  uint16 gloves[2];
} ZsprSheet;

// Reads |data|, checking every offset. False when it is no well-formed ZSPR player sheet.
bool Zspr_Parse(const uint8 *data, size_t len, ZsprSheet *out);

// The game's own player tiles, also while a custom sheet stands in their place (player_sprite.c).
const uint8 *PlayerSprite_StockTiles(void);

// The fifteen colors the player's sheet draws the rabbit with: the custom sheet's own, or the game's.
const uint16 *PlayerSprite_BunnyColors(void);

#endif  // GAME_HOOKS_ZSPR_H
