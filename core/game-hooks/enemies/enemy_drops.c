/* @layer core-game-hooks @kind native */
// The packs enemies drop from, and what trees and the digging game give, from the seed.
//
// The app draws whole lists and hands them over: seven packs of eight, in the game's own order, and an
// eighth list for trees and digging. The game goes on walking through a pack one entry per drop. An
// entry of 0 and a chance of -1 are the original.
#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "mods/mod_hooks.h"
#include "enemy_drops.h"

enum { kPacks = 7,
       kGround = kPacks,
       kLists = kPacks + 1,
       kEntries = 8,
       kAsInGame = -1,
       kPercent = 100,
       kFirstDrop = 0xd8,
       kLastDrop = 0xe3 };

static uint8 g_lists[kLists][kEntries];
static int8 g_chance[kLists] = {kAsInGame, kAsInGame, kAsInGame, kAsInGame, kAsInGame, kAsInGame, kAsInGame, kAsInGame};

EMSCRIPTEN_KEEPALIVE
int WasmSetDrop(int list, int entry, int type) {
  if (list < 0 || list >= kLists || entry < 0 || entry >= kEntries) return 0;
  if (type != 0 && (type < kFirstDrop || type > kLastDrop)) return 0;
  g_lists[list][entry] = (uint8)type;
  return 1;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetDropChance(int list, int percent) {
  if (list < 0 || list >= kLists) return 0;
  g_chance[list] = (int8)clampi(percent, kAsInGame, kPercent);
  return 1;
}

static bool Armed(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0;
}

static bool Rolled(int list, uint8 roll) {
  return roll * kPercent < g_chance[list] * 256;
}

uint8 GameHook_DropAt(uint8 at, uint8 vendored) {
  uint8 drop = at < kPacks * kEntries ? g_lists[at / kEntries][at % kEntries] : 0;
  return Mods_Drop(at, Armed() && drop != 0 ? drop : vendored);
}

bool GameHook_PackDrops(uint8 pack, uint8 roll, bool vendored) {
  return Armed() && pack < kPacks && g_chance[pack] != kAsInGame ? Rolled(pack, roll) : vendored;
}

uint8 GameHook_GroundFind(uint8 vendored) {
  if (!Armed()) return vendored;
  if (g_chance[kGround] != kAsInGame && !Rolled(kGround, GetRandomNumber())) return 0;
  return g_lists[kGround][0] == 0 ? vendored : g_lists[kGround][GetRandomNumber() & (kEntries - 1)];
}
