/* @layer core-game-hooks @kind native */
// The tables of a shared room's enemies as one block, and the switch.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "room_enemies.h"
#include "shared_progress.h"

static bool s_on;

// Every table with one byte a slot that belongs to an enemy.
static const uint32 kColumns[kRoomEnemies_Columns] = {
  0x0b58,
  0x0b6b,
  0x0b89,
  0x0ba0,
  0x0bb0,
  0x0bc0,
  0x0bd0,
  0x0be0,
  0x0c9a,
  0x0caa,
  0x0cba,
  0x0cd2,
  0x0ce2,
  0x0d00,
  0x0d10,
  0x0d20,
  0x0d30,
  0x0d40,
  0x0d50,
  0x0d60,
  0x0d70,
  0x0d80,
  0x0d90,
  0x0da0,
  0x0db0,
  0x0dc0,
  0x0dd0,
  0x0de0,
  0x0df0,
  0x0e00,
  0x0e10,
  0x0e20,
  0x0e30,
  0x0e40,
  0x0e50,
  0x0e60,
  0x0e70,
  0x0e80,
  0x0e90,
  0x0ea0,
  0x0eb0,
  0x0ec0,
  0x0ed0,
  0x0ee0,
  0x0ef0,
  0x0f00,
  0x0f10,
  0x0f20,
  0x0f30,
  0x0f40,
  0x0f50,
  0x0f60,
  0x0f70,
  0x0f80,
  0x0f90,
  0x1f9c2,
  0x1fa1c,
  0x1fa2c,
  0x1fa3c,
  0x1fa4c,
};

static uint8 *Single(int i) {
  if (i == 0) return &byte_7E0FA1;
  if (i == 1) return &item_drop_luck;
  if (i == 2) return &luck_kill_counter;
  if (i == 3) return &sprite_limit_instance;
  if (i < 12) return &prizes_arr1[i - 4];
  return (uint8 *)&sprite_where_in_room[dungeon_room_index2] + (i - 12);
}

bool RoomEnemies_Open(void) {
  return s_on && DevTeleport_Gate() && SharedProgress_Open() && player_is_indoors;
}

void RoomEnemies_Pack(uint8 *out) {
  for (int i = 0; i < kRoomEnemies_Columns; i++, out += kRoomEnemies_Slots) memcpy(out, &g_ram[kColumns[i]], kRoomEnemies_Slots);
  for (int i = 0; i < kRoomEnemies_Singles; i++) out[i] = *Single(i);
}

void RoomEnemies_Unpack(const uint8 *in) {
  for (int i = 0; i < kRoomEnemies_Columns; i++, in += kRoomEnemies_Slots) memcpy(&g_ram[kColumns[i]], in, kRoomEnemies_Slots);
  for (int i = 0; i < kRoomEnemies_Singles; i++) *Single(i) = in[i];
}

void RoomEnemies_ReadPlayer(RoomPlayer *out) {
  *out = (RoomPlayer){link_x_coord, link_y_coord, (uint8)link_z_coord, link_is_on_lower_level, link_direction_facing,
                      (uint8)(kRoomPlayer_Here | (link_cape_mode ? kRoomPlayer_Caped : 0))};
}

EMSCRIPTEN_KEEPALIVE
void WasmRoomEnemiesSet(int on) {
  s_on = on != 0;
  RoomEnemies_ForgetHits();
}

// The enemies of the loaded room as one block, or 0 while they are not shared.
EMSCRIPTEN_KEEPALIVE
int WasmRoomEnemiesRead(void) {
  static uint8 block[kRoomEnemies_Bytes];
  if (!RoomEnemies_Open()) return 0;
  RoomEnemies_Pack(block);
  return (int)(uintptr_t)block;
}

// Puts such a block back. 1 when taken.
EMSCRIPTEN_KEEPALIVE
int WasmRoomEnemiesWrite(const uint8 *block, int size) {
  if (!RoomEnemies_Open() || block == NULL || size != kRoomEnemies_Bytes) return 0;
  RoomEnemies_Unpack(block);
  return 1;
}

// Where this player stands, eight bytes, or 0 while the enemies are not shared.
EMSCRIPTEN_KEEPALIVE
int WasmRoomEnemiesPlayer(void) {
  static RoomPlayer player;
  if (!RoomEnemies_Open()) return 0;
  RoomEnemies_ReadPlayer(&player);
  return (int)(uintptr_t)&player;
}
