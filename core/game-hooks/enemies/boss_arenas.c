/* @layer core-game-hooks @kind native */
// Which boss stands in which boss room, from the seed.
//
// Every boss of the game keeps to a square of 16 by 16 tiles and works with the low bytes of its
// position, so it can fight in any room that has such a square at the same place of a quarter. The two
// round rooms with a hole in the middle have theirs across all four quarters.
//
// The app checks which pairs work and hands over a table. With the gate clear or the entry empty the
// room is the game's own, byte for byte.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "minigames/seed_tables.h"
#include "boss_arenas.h"

enum { kArenas = 17,
       kFirstSheetRow = 0x40 };

static const BossArena kArena[kArenas] = {
  {0xc8, kBoss_Armos, 16, 16, 5},
  {0x33, kBoss_Lanmolas, 0, 16, 4},
  {0x07, kBoss_Moldorm, 8, 6, 5},
  {0x5a, kBoss_Helmasaur, 16, 16, 4},
  {0x06, kBoss_Arrghus, 0, 16, 4},
  {0x29, kBoss_Mothula, 16, 16, 0},
  {0xac, kBoss_Blind, 16, 16, 4},
  {0xde, kBoss_Kholdstare, 16, 0, 4},
  {0x90, kBoss_Vitreous, 0, 16, 6},
  {0xa4, kBoss_Trinexx, 0, 16, 5},
  {0x1c, kBoss_Armos, 16, 16, 5},
  {0x6c, kBoss_Lanmolas, 0, 16, 6},
  {0x4d, kBoss_Moldorm, 8, 8, 5},
  {0x2cd, kBoss_Arrghus, 0, 16, 0},
  {0x2ad, kBoss_Mothula, 16, 16, 0},
  {0x2ec, kBoss_Blind, 0, 16, 0},
  {0x269, kBoss_Helmasaur, 16, 16, 0},
};

static const BossHome kHome[kBosses] = {
  [kBoss_Armos] = {0xc8, 16, 16, {0x53}, 0x19},
  [kBoss_Lanmolas] = {0x33, 0, 16, {0x54}, 0},
  [kBoss_Moldorm] = {0x07, 8, 6, {0x09}, 0},
  [kBoss_Helmasaur] = {0x5a, 16, 16, {0x92}, 0},
  [kBoss_Arrghus] = {0x06, 0, 16, {0x8c, 0x8d}, 0},
  [kBoss_Mothula] = {0x29, 16, 16, {0x88}, 0},
  [kBoss_Blind] = {0xac, 16, 16, {0xce}, 0},
  [kBoss_Kholdstare] = {0xde, 16, 0, {0xa2, 0xa3, 0xa4}, 0},
  [kBoss_Vitreous] = {0x90, 0, 16, {0xbd}, 0},
  [kBoss_Trinexx] = {0xa4, 0, 16, {0xcb, 0xcc, 0xcd}, 0},
};

static int8 g_boss_of[kArenas] = {kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None,
                                  kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None, kBoss_None};

EMSCRIPTEN_KEEPALIVE
int WasmSetArenaBoss(int arena, int boss) {
  if (arena < 0 || arena >= kArenas || boss < kBoss_None || boss >= kBosses) return 0;
  g_boss_of[arena] = (int8)boss;
  return 1;
}

const BossArena *BossArena_Of(uint16 room) {
  for (int i = 0; i < kArenas; i++)
    if (kArena[i].room == room) return &kArena[i];
  return NULL;
}

const BossHome *BossArena_HomeOf(BossKind boss) {
  return &kHome[boss];
}

BossKind BossArena_GuestIn(uint16 room) {
  if (!(enhanced_features4 & kSeedTables_Gate)) return kBoss_None;
  const BossArena *arena = BossArena_Of(room);
  if (arena == NULL) return kBoss_None;
  BossKind boss = (BossKind)g_boss_of[arena - kArena];
  return boss == arena->usual ? kBoss_None : boss;
}

bool GameHook_IsGuestHere(BossKind boss) {
  return player_is_indoors && BossArena_GuestIn(dungeon_room_index) == boss;
}

bool GameHook_GuestIsHere(void) {
  return player_is_indoors && BossArena_GuestIn(dungeon_room_index) != kBoss_None;
}
