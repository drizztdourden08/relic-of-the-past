/* @layer core-game-hooks @kind native */
// Two pictures of the base game the second cartridge redrew, read from the player's own copy at import
// (kGbaAlttpChangedPictures): the witch's helper and the symbol on the floor of the Eastern Palace.
#ifndef CHANGED_PICTURES_H
#define CHANGED_PICTURES_H

#include "src/types.h"

/** Draws the witch's helper as the cartridge does (kHandheld_NewWitchHelper). False when the original
 *  picture is wanted. Call site: Sprite_MagicShopAssistant_Main (sprite_main.c). */
bool GameHook_DrawWitchHelper(int k);

/** Puts the cartridge's symbol into a background sheet that was unpacked to |dst|
 *  (kHandheld_EasternFloor). It shows from the next room on. Call site: Decomp_bg (load_gfx.c). */
void GameHook_ChangeBgSheet(uint8 *dst, int sheet);

#endif  // CHANGED_PICTURES_H
