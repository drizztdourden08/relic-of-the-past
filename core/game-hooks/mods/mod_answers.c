/* @layer core-game-hooks @kind native */
// Answers that stand in a table of a mod: prices, prizes, and what an enemy brings along.
//
// The core asks the mods at certain places (mod_hooks.h). A table is a fixed answer to such a question, so
// it needs no rule and no call of the host. Where both answer, the rule sees what the table made of the
// value. The host sends one list for all mods in their order, and the last row that fits counts.
#include "../game_hooks_internal.h"
#include "mod_answers.h"

enum { kMostAnswers = 128,
       kMostEnemies = 243,
       kLeave = 0xff,
       kHarmClass = 0x0f,
       kPack = 0x0f };

typedef struct TableAnswer {
  int32 hook, about, answer;
} TableAnswer;

// What stays as the game has it is kLeave.
typedef struct TableEnemy {
  uint8 type, health, harm, prizes;
} TableEnemy;

static TableAnswer g_answers[kMostAnswers];
static TableEnemy g_enemies[kMostEnemies];
static int g_answer_count, g_enemy_count;

// Copies the rows when they are whole and not too many. Returns how many, 0 for none.
static int Take(void *rows, const uint8 *bytes, int size, int row, int most) {
  if (bytes == NULL || size <= 0 || size % row != 0 || size / row > most) return 0;
  memcpy(rows, bytes, (size_t)size);
  return size / row;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetModAnswers(const uint8 *bytes, int size) {
  return g_answer_count = Take(g_answers, bytes, size, sizeof(TableAnswer), kMostAnswers);
}

EMSCRIPTEN_KEEPALIVE
int WasmSetModEnemies(const uint8 *bytes, int size) {
  return g_enemy_count = Take(g_enemies, bytes, size, sizeof(TableEnemy), kMostEnemies);
}

uint32 ModAnswers_Hooks(void) {
  uint32 hooks = 0;
  for (int i = 0; i < g_answer_count; i++) hooks |= (uint32)g_answers[i].hook;
  return hooks;
}

int ModAnswers_For(uint32 hook, int value, int about) {
  for (int i = g_answer_count - 1; i >= 0; i--)
    if ((uint32)g_answers[i].hook == hook && g_answers[i].about == about) return g_answers[i].answer;
  return value;
}

static void Change(int k, const TableEnemy *enemy) {
  if (enemy->health != kLeave) sprite_health[k] = enemy->health;
  if (enemy->harm != kLeave) sprite_bump_damage[k] = (sprite_bump_damage[k] & ~kHarmClass) | (enemy->harm & kHarmClass);
  if (enemy->prizes != kLeave) sprite_flags5[k] = (sprite_flags5[k] & ~kPack) | (enemy->prizes & kPack);
}

void GameHook_PrepareModEnemy(int k) {
  if (g_enemy_count == 0 || (g_wanted_gate_words[3] & kFeatures3_VanillaSafe)) return;
  for (int i = 0; i < g_enemy_count; i++)
    if (g_enemies[i].type == sprite_type[k]) Change(k, &g_enemies[i]);
}
