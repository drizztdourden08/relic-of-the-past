/* @layer core-game-hooks @kind native */
// The potions of the witch's hut when a mod changes their price (mod_cauldrons.c).
#ifndef GAME_HOOKS_MODS_MOD_CAULDRONS_H
#define GAME_HOOKS_MODS_MOD_CAULDRONS_H

#include "src/types.h"

// sprite_main.c Sprite_E9_PotionShop: draws and sells the cauldron in slot |k| for the price of a mod. False
// when no mod changes it, and the game's own routine runs.
bool GameHook_RunModCauldron(int k);

#endif  // GAME_HOOKS_MODS_MOD_CAULDRONS_H
