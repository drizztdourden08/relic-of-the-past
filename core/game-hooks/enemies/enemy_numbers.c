/* @layer core-game-hooks @kind native */
// How much health the enemies of a seed have, in percent of the game's own, for each group.
//
// The health byte cannot hold four times what a boss has, and several bosses change their ways at
// fixed marks of it. So the byte stays the game's and the blow is divided: at 400 percent a blow of 4
// takes 1. The rest of the division is kept per sprite, so the number of blows is exact.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "minigames/seed_tables.h"
#include "enemy_numbers.h"

enum { kSlots = 16,
       kPercent = 100,
       kLeastPercent = 25,
       kMostPercent = 400,
       kMostTaken = 248,
       kFirstSpecialBlow = 249,
       kLastFight = 0xf6 };

typedef struct Rest {
  uint8 type;
  uint8 health;
  uint16 left;
} Rest;

static uint16 g_health[kEnemyGroups] = {kPercent, kPercent, kPercent, kPercent, kPercent};
static Rest g_rest[kSlots];

EMSCRIPTEN_KEEPALIVE
int WasmSetEnemyHealth(int group, int percent) {
  if (group <= kEnemyGroup_None || group >= kEnemyGroups) return 0;
  g_health[group] = (uint16)clampi(percent, kLeastPercent, kMostPercent);
  return 1;
}

static int PercentOf(int k) {
  if (!(enhanced_features4 & kSeedTables_Gate)) return kPercent;
  return g_health[EnemyGroup_Of(k)];
}

// What an earlier blow on this very sprite left over. Another sprite in the slot, or more health than
// the last blow found, starts anew.
static uint16 LeftFor(int k) {
  const Rest *rest = &g_rest[k];
  return rest->type == sprite_type[k] && sprite_health[k] <= rest->health ? rest->left : 0;
}

static uint8 Taken(int k, uint8 dmg, int percent, uint16 *left) {
  int whole = dmg * kPercent + LeftFor(k);
  int taken = whole / percent;
  *left = (uint16)(whole % percent);
  // The last fight of the extra dungeon ends by its own count and never by the last point.
  if (taken >= sprite_health[k] && GbaAlttp_IsHostedSpriteType(k, kLastFight))
    taken = sprite_health[k] ? sprite_health[k] - 1 : 0;
  return (uint8)(taken > kMostTaken ? kMostTaken : taken);
}

uint8 GameHook_BlowWouldTake(int k, uint8 dmg) {
  int percent = PercentOf(k);
  uint16 left;
  return percent == kPercent || dmg == 0 || dmg >= kFirstSpecialBlow ? dmg : Taken(k, dmg, percent, &left);
}

uint8 GameHook_BlowTaken(int k, uint8 dmg) {
  int percent = PercentOf(k);
  if (percent == kPercent || dmg == 0 || dmg >= kFirstSpecialBlow) return dmg;
  uint16 left;
  uint8 taken = Taken(k, dmg, percent, &left);
  g_rest[k] = (Rest){.type = sprite_type[k], .health = sprite_health[k], .left = left};
  return taken;
}
