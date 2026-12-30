/* @layer core-game-hooks @kind native */
// Other enemies at the places a room or an outdoor screen lists (enemy_places.c).
#ifndef ENEMIES_ENEMY_PLACES_H
#define ENEMIES_ENEMY_PLACES_H

#include "src/types.h"

// The sprite that loads as number |k| of the room: |type|, or the one the seed puts there.
uint8 EnemyPlaces_InRoom(int k, uint8 type);

// The same for entry |entry| of the outdoor screen's list.
uint8 GameHook_OutdoorEnemy(int entry, uint8 type);

// After a room has loaded its sprites: the key goes from the enemy the game gave it to over to the one
// the seed chose. Call site: Dungeon_LoadSprites.
void GameHook_MoveEnemyKey(void);

#endif  // ENEMIES_ENEMY_PLACES_H
