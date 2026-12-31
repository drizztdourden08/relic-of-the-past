/* @layer core-game-hooks @kind native */
// People that mods bring along, with a picture and words of their own (mod_people.c).
#ifndef GAME_HOOKS_MODS_MOD_PEOPLE_H
#define GAME_HOOKS_MODS_MOD_PEOPLE_H

#include "src/types.h"

// Whether a mod has given the core any of them. Never under Vanilla Safe.
bool ModPeople_Any(void);

// Whether sprite |k| is one of them, whatever became of its mod.
bool ModPeople_Is(int k);

// The number of the person in slot |k|, as the host counts them.
int ModPeople_Number(int k);

// The whole life of the sprite in slot |k| for one frame, in place of the game's own handler.
void ModPeople_Run(int k);

// Puts person |number| down at a place in the world, for a rule.
void ModPeople_Place(int number, int x, int y);

#endif  // GAME_HOOKS_MODS_MOD_PEOPLE_H
