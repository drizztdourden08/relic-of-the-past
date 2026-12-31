/* @layer core-game-hooks @kind native */
// Other enemies in the rooms and outdoors, from the seed (the shared gate of the seed's tables).
//
// The app draws the seed's enemies and hands over one entry per changed place. Nothing is drawn here, so
// the tracker, the paths and the game cannot disagree. A place is a room, or an outdoor screen in one of
// the three versions of its list. With the gate clear or the list empty every sprite is the game's own.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "gba_alttp.h"
#include "minigames/seed_tables.h"
#include "enemy_places.h"
#include "boss_arenas.h"

enum { kMostPlaces = 1500,
       kRooms = 320,
       kOutdoors = 0x1000,
       kVersionShift = 8,
       kSlots = 16 };

typedef struct EnemyPlace {
  uint16 place;
  uint8 entry;
  uint8 type;
} EnemyPlace;

static EnemyPlace g_places[kMostPlaces];
static int g_count;
static uint8 g_key_holder[kRooms];  // the sprite's number plus one, 0 where the key stays

EMSCRIPTEN_KEEPALIVE
void WasmClearEnemyPlaces(void) {
  g_count = 0;
  memset(g_key_holder, 0, sizeof(g_key_holder));
}

EMSCRIPTEN_KEEPALIVE
int WasmAddEnemyPlace(int place, int entry, int type) {
  if (g_count >= kMostPlaces || place < 0 || place > 0xffff || entry < 0 || entry > 0xff || type < 0 || type > 0xff)
    return SeedRefusal_Tell(kSeedTable_Enemies);
  g_places[g_count++] = (EnemyPlace){(uint16)place, (uint8)entry, (uint8)type};
  return 1;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetEnemyKeyHolder(int room, int entry) {
  if (room < 0 || room >= kRooms || entry < 0 || entry >= kSlots) return SeedRefusal_Tell(kSeedTable_Enemies);
  g_key_holder[room] = (uint8)(entry + 1);
  return 1;
}

static bool Armed(void) {
  return g_count != 0 && (enhanced_features4 & kSeedTables_Gate) != 0;
}

static uint8 TypeAt(int place, int entry, uint8 type) {
  for (int i = 0; i < g_count; i++)
    if (g_places[i].place == place && g_places[i].entry == entry) return g_places[i].type;
  return type;
}

uint8 EnemyPlaces_InRoom(int k, uint8 type) {
  // A boss from elsewhere brings a list of his own, so the numbers of the table do not fit it.
  if (!Armed() || GbaAlttp_IsBakedRoomActive() || BossArena_GuestIn(dungeon_room_index2) != kBoss_None) return type;
  return TypeAt(dungeon_room_index2, k, type);
}

uint8 GameHook_OutdoorEnemy(int entry, uint8 type) {
  if (!Armed()) return type;
  int version = sram_progress_indicator == 3 ? 2 : sram_progress_indicator == 2 ? 1
                                                                                : 0;
  return TypeAt(kOutdoors | version << kVersionShift | BYTE(overworld_area_index), entry, type);
}

void GameHook_MoveEnemyKey(void) {
  if ((enhanced_features4 & kSeedTables_Gate) == 0 || GbaAlttp_IsBakedRoomActive() || BossArena_GuestIn(dungeon_room_index2) != kBoss_None) return;
  if (dungeon_room_index2 >= kRooms) return;
  int to = g_key_holder[dungeon_room_index2] - 1;
  if (to < 0) return;
  for (int k = 0; k < kSlots; k++) {
    uint8 key = sprite_die_action[k];
    if (key == 0 || k == to) continue;
    sprite_die_action[k] = 0;
    sprite_die_action[to] = key;
    return;
  }
}
