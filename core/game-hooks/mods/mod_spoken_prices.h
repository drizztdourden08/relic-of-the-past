/* @layer core-game-hooks @kind native */
// The prices that people of the game only speak, when a mod changes them (mod_spoken_prices.c).
#ifndef GAME_HOOKS_MODS_MOD_SPOKEN_PRICES_H
#define GAME_HOOKS_MODS_MOD_SPOKEN_PRICES_H

#include "src/types.h"

// Puts the prices of the mods into the line just loaded into the text buffer, up to |end|. Returns the new end.
uint8 *Mods_SpeakPrices(uint8 *end);

#endif  // GAME_HOOKS_MODS_MOD_SPOKEN_PRICES_H
