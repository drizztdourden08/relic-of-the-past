/* @layer core-game-hooks @kind native */
// Answers that stand in a table of a mod, so a mod without code can change them too (mod_answers.c).
#ifndef GAME_HOOKS_MODS_MOD_ANSWERS_H
#define GAME_HOOKS_MODS_MOD_ANSWERS_H

#include "src/types.h"

// The places (kModHook_*) for which a table holds an answer.
uint32 ModAnswers_Hooks(void);

// The table's answer to |hook|, or |value| when it has none.
int ModAnswers_For(uint32 hook, int value, int about);

// sprite.c SpritePrep_LoadProperties: the health, the harm and the pack of prizes a table gives the enemy
// that was just set up in slot |k|.
void GameHook_PrepareModEnemy(int k);

#endif  // GAME_HOOKS_MODS_MOD_ANSWERS_H
