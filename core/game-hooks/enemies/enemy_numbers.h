/* @layer core-game-hooks @kind native */
// Health and damage of the enemies, by group, from the seed (enemy_numbers.c, enemy_harm.c).
#ifndef ENEMIES_ENEMY_NUMBERS_H
#define ENEMIES_ENEMY_NUMBERS_H

#include "src/types.h"

typedef enum EnemyGroup {
  kEnemyGroup_None = 0,
  kEnemyGroup_Small,
  kEnemyGroup_Soldier,
  kEnemyGroup_Large,
  kEnemyGroup_Boss,
  kEnemyGroups,
} EnemyGroup;

enum { kEighthsPerHeart = 8 };

// The group sprite |k| belongs to, kEnemyGroup_None for everything that is no enemy.
EnemyGroup EnemyGroup_Of(int k);

// The health a blow of |dmg| takes from sprite |k|. The health byte keeps the game's own number, so the
// marks a boss changes its ways at stay where they are; what the percentage leaves over waits for the
// next blow. With the gate clear or the group at 100 percent it is |dmg|.
uint8 GameHook_BlowTaken(int k, uint8 dmg);

// The same number without booking it, for a question asked before the blow lands.
uint8 GameHook_BlowWouldTake(int k, uint8 dmg);

// What sprite |k| does to Link. |row| is the game's row for its damage class: green, blue, red mail.
uint8 GameHook_HarmFrom(int k, const int8 *row);

// The same for the bosses that hurt by a number of their own, which no mail lowers.
uint8 GameHook_HarmOfBoss(uint8 dmg);

#endif  // ENEMIES_ENEMY_NUMBERS_H
