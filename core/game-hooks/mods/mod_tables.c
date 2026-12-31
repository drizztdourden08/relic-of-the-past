/* @layer core-game-hooks @kind native */
// Tables of the game that a mod brings its own copy of: the rooms, their people, their chests, the
// entrances and the like.
//
// The game reaches each of its tables through one pointer (src/assets.h), so a copy needs no change in the
// code that reads it. The copies belong to this file and the game's own tables are never written to. The
// pointers are turned at the start of a frame only. A room that is in play keeps what it was loaded with,
// and the next one comes from the copy.
//
// Another part of the hooks may turn the same pointer (language_screens_assets.c). What stands there when
// a copy goes in is what comes back when it goes out.
#include <stdlib.h>
#include "../game_hooks_internal.h"
#include "../handheld/bee_shop.h"
#include "mod_tables.h"

typedef struct ModTable {
  const uint8 *own;
  uint8 *copy;
  uint32 own_size, size;
  bool in;
} ModTable;

static ModTable g_tables[kNumberOfAssets];

// One bit for each room from kFirstModRoom on: the rooms the copies hold, as the host said and as it counts
// in this frame, and every room that was ever given to a mod on this profile.
static uint32 g_rooms, g_rooms_now, g_rooms_given;

static void TurnIn(int table) {
  ModTable *t = &g_tables[table];
  if (g_asset_ptrs[table] == t->copy) return;
  t->own = g_asset_ptrs[table];
  t->own_size = g_asset_sizes[table];
  g_asset_ptrs[table] = t->copy;
  g_asset_sizes[table] = t->size;
  t->in = true;
}

static void TurnOut(int table) {
  ModTable *t = &g_tables[table];
  if (t->in && g_asset_ptrs[table] == t->copy) {
    g_asset_ptrs[table] = t->own;
    g_asset_sizes[table] = t->own_size;
  }
  t->in = false;
}

// Gives the core a copy of |table|, or takes it away with |size| 0. It counts from the next frame on. False
// when there is no such table.
EMSCRIPTEN_KEEPALIVE
int WasmSetModTable(int table, const uint8 *bytes, int size) {
  if (table < 0 || table >= kNumberOfAssets) return 0;
  ModTable *t = &g_tables[table];
  TurnOut(table);
  free(t->copy);
  t->copy = NULL;
  t->size = 0;
  if (bytes == NULL || size <= 0) return 1;
  t->copy = malloc((size_t)size);
  if (t->copy == NULL) return 0;
  memcpy(t->copy, bytes, (size_t)size);
  t->size = (uint32)size;
  return 1;
}

// Which of the rooms that mods may add have data in the copies, and which were given to a mod on this
// profile, whether it is on or not. It counts from the next frame on.
EMSCRIPTEN_KEEPALIVE
void WasmSetModRooms(uint32 rooms, uint32 given) {
  g_rooms = rooms;
  g_rooms_given = given | rooms;
}

bool Mods_LostRoom(int room) {
  if (g_rooms_given == 0 || room < kFirstModRoom || room >= kEndOfRoomNumbers) return false;
  if (room == kBeeShop_Room && BeeShop_IsOpen()) return false;
  return room >= kEndOfModRooms || (g_rooms_now >> (room - kFirstModRoom) & 1) == 0;
}

bool Mods_EverHadRooms(void) {
  return g_rooms_given != 0;
}

void Mods_TakeTables(void) {
  bool safe = (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) != 0;
  g_rooms_now = safe ? 0 : g_rooms;
  for (int table = 0; table < kNumberOfAssets; table++) {
    if (g_tables[table].copy == NULL) continue;
    if (safe) TurnOut(table);
    else TurnIn(table);
  }
}
