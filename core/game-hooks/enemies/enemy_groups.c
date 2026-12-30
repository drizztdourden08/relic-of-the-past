/* @layer core-game-hooks @kind native */
// Which of the four groups a sprite belongs to: small enemy, soldier, large enemy, boss.
//
// The game has no such list. Large are the ones that take a dozen points or hit for a heart and more.
// What only looks like an enemy (a trap, a stone, a bubble no weapon harms) is in no group.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "enemy_numbers.h"

enum { kTypes = 0xd8,
       kLastFight = 0xf6,
       kShieldEater = 0xf8 };

#define S kEnemyGroup_Small
#define G kEnemyGroup_Soldier
#define L kEnemyGroup_Large
#define B kEnemyGroup_Boss

static const uint8 kGroupOfType[kTypes] = {
  // clang-format off
  S, S, 0, 0, 0, 0, 0, 0, S, B, S, 0, 0, S, S, S,  // 00
  S, L, S, S, 0, 0, 0, 0, S, S, 0, 0, 0, 0, 0, 0,  // 10
  S, 0, S, S, S, 0, S, S, 0, 0, 0, 0, 0, 0, 0, 0,  // 20
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, S, G,  // 30
  0, G, G, G, G, G, G, G, G, G, G, G, S, 0, S, S,  // 40
  0, L, 0, B, B, S, S, 0, S, 0, 0, 0, 0, 0, 0, 0,  // 50
  0, 0, 0, S, S, 0, 0, 0, 0, 0, G, G, 0, S, S, S,  // 60
  0, S, 0, 0, 0, 0, 0, 0, 0, 0, B, 0, S, 0, 0, 0,  // 70
  0, S, 0, L, L, S, S, 0, B, 0, 0, L, B, B, L, S,  // 80
  L, L, B, 0, 0, 0, 0, 0, 0, S, 0, S, 0, S, 0, 0,  // 90
  S, L, B, B, B, S, S, S, S, S, S, 0, 0, 0, 0, 0,  // a0
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, B, B, 0,  // b0
  0, 0, 0, L, 0, 0, 0, S, 0, S, L, B, B, B, B, L,  // c0
  L, 0, 0, S, 0, 0, B, 0,                          // d0
  // clang-format on
};

EnemyGroup EnemyGroup_Of(int k) {
  if (GbaAlttp_IsHostedSpriteType(k, kLastFight)) return kEnemyGroup_Boss;
  if (GbaAlttp_IsHostedSpriteType(k, kShieldEater)) return kEnemyGroup_Large;
  return sprite_type[k] < kTypes ? (EnemyGroup)kGroupOfType[sprite_type[k]] : kEnemyGroup_None;
}
