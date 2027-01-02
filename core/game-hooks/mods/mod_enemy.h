/* @layer core-game-hooks @kind native */
// How an enemy that a mod brings along walks and fights (mod_enemy.c).
#ifndef GAME_HOOKS_MODS_MOD_ENEMY_H
#define GAME_HOOKS_MODS_MOD_ENEMY_H

#include "mod_people.h"

// One frame of the enemy in slot |k|: blows, touch and its way.
void ModEnemy_Move(int k, const ModPerson *p);

#endif  // GAME_HOOKS_MODS_MOD_ENEMY_H
