/* @layer core-game-hooks @kind native */
// What lies under a bush, from the seed (the shared gate of the seed's tables).
//
// Each world is original, moved or new. Moved shuffles the finds of one area among their places. New
// draws every bush from the shares the player set. In any of them a share of the bushes can hide an
// enemy in place of what they hold. All of it comes from the seed, the area and the place, so
// a bush that grew back holds the same again and two players of a seed find the same.
//
// A bush that hides a hole, a stair or a warp keeps it: those have a number from 0x80 up, and the
// vendored list answers for them. With the gate clear or a world left original nothing here runs.
#include "game_hooks_internal.h"
#include "src/assets.h"
#include "bush_secrets.h"
#include "minigames/seed_tables.h"

enum {
  kWorlds = 2,
  kContents = 10,
  kContent_Enemy = 8,
  kEnemies = 5,
  kWay_Original = 0,
  kWay_Moved = 1,
  kWay_New = 2,
  kBush = 0x36,
  kDarkBush = 0x72A,
  kSecret_Nothing = 22,
  kSpecialSecret = 0x80,
  kMostFinds = 64,
};

typedef struct BushRules {
  uint8 way;
  uint8 enemies;  // one bit per kind
  uint8 ambush;   // percent
  uint16 shares[kContents];
} BushRules;

// The game's secret numbers, in the order of the shares: green and blue rupee, heart, magic, bomb,
// arrows, fairy, bee, an enemy (from the list below), nothing.
static const uint8 kSecretOfContent[kContents] = {1, 7, 6, 12, 5, 9, 20, 3, 0, kSecret_Nothing};
// A crab, a soldier, another soldier, a skull, a cucco.
static const uint8 kSecretOfEnemy[kEnemies] = {2, 17, 15, 16, 14};

static BushRules g_rules[kWorlds];
static uint32 g_seed;
static bool g_sure;

EMSCRIPTEN_KEEPALIVE
void WasmSetBushSeed(int seed) {
  g_seed = (uint32)seed;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetBushRules(int world, int way, int enemies) {
  if (world < 0 || world >= kWorlds || way < kWay_Original || way > kWay_New) return 0;
  memset(&g_rules[world], 0, sizeof(g_rules[world]));
  g_rules[world].way = (uint8)way;
  g_rules[world].enemies = (uint8)(enemies & ((1 << kEnemies) - 1));
  return 1;
}

// How many bushes in a hundred hide an enemy, whatever else the world's way puts under them.
EMSCRIPTEN_KEEPALIVE
int WasmSetBushAmbush(int world, int percent) {
  if (world < 0 || world >= kWorlds) return 0;
  g_rules[world].ambush = (uint8)clampi(percent, 0, 100);
  return 1;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetBushShare(int world, int content, int share) {
  if (world < 0 || world >= kWorlds || content < 0 || content >= kContents) return 0;
  g_rules[world].shares[content] = (uint16)clampi(share, 0, 1000);
  return 1;
}

static uint32 Mixed(uint32 value) {
  value ^= g_seed;
  value = (value ^ value >> 16) * 0x45d9f3bu;
  value = (value ^ value >> 16) * 0x45d9f3bu;
  return value ^ value >> 16;
}

static uint32 HashAt(uint16 pos, uint32 salt) {
  return Mixed((uint32)BYTE(overworld_screen_index) << 16 ^ pos ^ salt << 24);
}

// The finds of this area: their places and numbers, the special ones left out.
static int FindsOfArea(uint16 *places, uint8 *finds) {
  const uint8 *ptr = kOverworldSecrets + kOverworldSecrets_Offs[overworld_screen_index];
  int count = 0;
  for (; WORD(*ptr) != 0xffff && count < kMostFinds; ptr += 3) {
    if (ptr[2] == 0 || ptr[2] >= kSpecialSecret) continue;
    places[count] = WORD(*ptr) & 0x7fff;
    finds[count++] = ptr[2];
  }
  return count;
}

static bool IsSpecial(uint16 pos) {
  const uint8 *ptr = kOverworldSecrets + kOverworldSecrets_Offs[overworld_screen_index];
  for (; WORD(*ptr) != 0xffff; ptr += 3)
    if ((WORD(*ptr) & 0x7fff) == pos) return ptr[2] >= kSpecialSecret;
  return false;
}

static int MovedFind(uint16 pos) {
  uint16 places[kMostFinds];
  uint8 finds[kMostFinds];
  int count = FindsOfArea(places, finds);
  for (int i = count - 1; i > 0; i--) {
    int j = (int)(HashAt((uint16)i, 1) % (uint32)(i + 1));
    uint8 held = finds[i];
    finds[i] = finds[j];
    finds[j] = held;
  }
  for (int i = 0; i < count; i++)
    if (places[i] == pos) return finds[i];
  return -1;
}

static int EnemyAt(uint16 pos, uint8 kinds) {
  int count = 0, wanted;
  for (int i = 0; i < kEnemies; i++) count += kinds >> i & 1;
  if (count == 0) return kSecret_Nothing;
  wanted = (int)(HashAt(pos, 3) % (uint32)count);
  for (int i = 0; i < kEnemies; i++)
    if ((kinds >> i & 1) && wanted-- == 0) return kSecretOfEnemy[i];
  return kSecret_Nothing;
}

static int NewFind(uint16 pos, const BushRules *rules) {
  uint32 total = 0, drawn;
  for (int i = 0; i < kContents; i++) total += rules->shares[i];
  if (total == 0) return kSecret_Nothing;
  drawn = HashAt(pos, 2) % total;
  for (int i = 0; i < kContents; i++) {
    if (drawn < rules->shares[i]) return i == kContent_Enemy ? EnemyAt(pos, rules->enemies) : kSecretOfContent[i];
    drawn -= rules->shares[i];
  }
  return kSecret_Nothing;
}

static int UnderBush(uint16 pos) {
  const BushRules *rules = &g_rules[(overworld_screen_index & 0x40) != 0];
  uint16 tile = dung_bg2[pos >> 1];
  if (!(enhanced_features4 & kSeedTables_Gate)) return -1;
  if (rules->way == kWay_Original && rules->ambush == 0) return -1;
  bool bush = (tile == kBush || tile == kDarkBush) && !IsSpecial(pos);
  if (bush && HashAt(pos, 4) % 100 < rules->ambush) return EnemyAt(pos, rules->enemies);
  if (rules->way == kWay_Moved) return IsSpecial(pos) ? -1 : MovedFind(pos);
  return bush && rules->way == kWay_New ? NewFind(pos, rules) : -1;
}

int GameHook_SecretUnder(uint16 pos) {
  int found = GameHook_MazeSecret(pos);
  g_sure = false;
  if (found >= 0) return found;
  found = UnderBush(pos);
  g_sure = found >= 0;
  return found;
}

bool GameHook_SecretIsSure(void) {
  bool sure = g_sure;
  g_sure = false;
  return sure;
}
