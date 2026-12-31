/* @layer core-game-hooks @kind native */
// People and enemies that mods bring along, with a picture of their own (mod_people.c).
#ifndef GAME_HOOKS_MODS_MOD_PEOPLE_H
#define GAME_HOOKS_MODS_MOD_PEOPLE_H

#include "src/types.h"

enum { kPerson = 0,
       kEnemy_Stays = 1,
       kEnemy_Wanders = 2,
       kEnemy_Follows = 3,
       kKinds = 4 };

// One of them as the host packs it: the line, the height in pixels (16, 24 or 32), the ways it has pictures
// for (1 or 4: right, left, down, up), the frames of each way and how long one stays, then what it is, its
// health, the class of its harm (kPlayerDamages), its speed, its pack of prizes, and one spare byte.
typedef struct ModPerson {
  uint16 line;
  uint8 height, ways, frames, pace, kind, health, harm, speed, prizes, spare;
} ModPerson;

// sprite_main.c, the two tables of handlers: the arrival and the life of the sprite type no room of the game
// uses. The tables had no handler for it, and the game would stop there.
void GameHook_PrepareModPerson(int k);
void GameHook_RunModPerson(int k);

// Whether a mod has given the core any of them. Never under Vanilla Safe.
bool ModPeople_Any(void);

// Whether sprite |k| is one of them, whatever became of its mod.
bool ModPeople_Is(int k);

// True when the one in slot |k| just went over the edge of a pit in a room, and then falls the way sprites do
// outdoors. The game's falling figure is a soldier, whose tiles only some rooms load.
bool ModPeople_FallsDeep(int k);

// The number of the one in slot |k|, as the host counts them.
int ModPeople_Number(int k);

// Puts number |number| down at a place in the world, for a rule.
void ModPeople_Place(int number, int x, int y);

// What a blow of kind |weapon| takes from the one in slot |k|, in place of the game's |damage|.
uint8 ModPeople_Blow(int k, int weapon, uint8 damage);

#endif  // GAME_HOOKS_MODS_MOD_PEOPLE_H
