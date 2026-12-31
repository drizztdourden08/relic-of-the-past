/* @layer core-game-hooks @kind native */
// Items that mods bring along, with a picture and a line of their own (mod_items.c).
#ifndef GAME_HOOKS_MODS_MOD_ITEMS_H
#define GAME_HOOKS_MODS_MOD_ITEMS_H

#include "src/types.h"

// Whether a mod has given the core any of them. Never under Vanilla Safe.
bool ModItems_Any(void);

// Hands an item to the player, for a rule: |number| is kModItem_First plus its number.
void ModItems_Give(int number);

// What an opened chest hands over: the receipt that stands in for an item of a mod, or |item| itself.
uint8 ModItems_FromChest(uint8 item);

// Whether receipt |item| is the one that stands in for an item of a mod now, so it pays nothing.
bool ModItems_StandsIn(uint8 item);

// The picture of the sprite pack table to show for receipt |item|, and the line to say; -1 for the game's own.
int ModItems_PictureOf(uint8 item);
int ModItems_LineOf(uint8 item);

// The receipt was just made: from now on it knows its item itself.
void ModItems_Received(void);

#endif  // GAME_HOOKS_MODS_MOD_ITEMS_H
