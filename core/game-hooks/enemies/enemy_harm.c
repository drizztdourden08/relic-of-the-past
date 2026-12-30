/* @layer core-game-hooks @kind native */
// How much the enemies of a seed hurt: a percentage per group, what the mail is worth, and the most one
// hit may take. Every number is in eighths of a heart, the game's own unit.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "minigames/seed_tables.h"
#include "enemy_numbers.h"

enum { kSlots = 16,
       kPercent = 100,
       kMostPercent = 400,
       kMailAsInGame = -1,
       kMails = 3,
       // A blow further below zero than this reads as health left (Link_ControlHandler).
       kMostBelowZero = 80 };

static uint16 g_harm[kEnemyGroups] = {kPercent, kPercent, kPercent, kPercent, kPercent};
static int g_mail[kMails] = {kPercent, kMailAsInGame, kMailAsInGame};
static uint8 g_most;  // 0: no limit

EMSCRIPTEN_KEEPALIVE
int WasmSetEnemyHarm(int group, int percent) {
  if (group <= kEnemyGroup_None || group >= kEnemyGroups) return 0;
  g_harm[group] = (uint16)clampi(percent, 0, kMostPercent);
  return 1;
}

// |blue| and |red|: what is left of a hit in that mail, in percent, or -1 for the game's own table.
EMSCRIPTEN_KEEPALIVE
void WasmSetHarmRules(int blue, int red, int most_hearts) {
  g_mail[1] = clampi(blue, kMailAsInGame, kPercent);
  g_mail[2] = clampi(red, kMailAsInGame, kPercent);
  g_most = (uint8)clampi(most_hearts * kEighthsPerHeart, 0, 255);
}

static bool BossIsHere(void) {
  for (int i = 0; i < kSlots; i++)
    if (sprite_state[i] && EnemyGroup_Of(i) == kEnemyGroup_Boss) return true;
  return false;
}

// A stone, a flame or a blade counts with the boss it flies for, else with the small enemies.
static EnemyGroup GroupOfHarm(int k) {
  EnemyGroup group = EnemyGroup_Of(k);
  if (group != kEnemyGroup_None) return group;
  return BossIsHere() ? kEnemyGroup_Boss : kEnemyGroup_Small;
}

static int Share(int dmg, int percent) {
  int part = (dmg * percent + kPercent / 2) / kPercent;
  return part == 0 && dmg != 0 && percent != 0 ? 1 : part;
}

static uint8 Bounded(int dmg) {
  if (g_most != 0 && dmg > g_most) dmg = g_most;
  return (uint8)clampi(dmg, 0, link_health_current + kMostBelowZero);
}

uint8 GameHook_HarmFrom(int k, const int8 *row) {
  uint8 mail = link_armor < kMails ? link_armor : 0;
  if (!(enhanced_features4 & kSeedTables_Gate)) return row[link_armor];
  int dmg = g_mail[mail] == kMailAsInGame ? row[mail] : Share(row[0], g_mail[mail]);
  return Bounded(Share(dmg, g_harm[GroupOfHarm(k)]));
}

uint8 GameHook_HarmOfBoss(uint8 dmg) {
  if (!(enhanced_features4 & kSeedTables_Gate)) return dmg;
  return Bounded(Share(dmg, g_harm[kEnemyGroup_Boss]));
}
