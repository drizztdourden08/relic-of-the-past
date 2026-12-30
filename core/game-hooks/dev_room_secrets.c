/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "gba_alttp.h"

enum { kSecretBytes = 3,
       kSecretCap = 64,
       kWhirlpoolTravel = 9 };

static uint8 g_secrets[1 + kSecretCap * kSecretBytes];

EMSCRIPTEN_KEEPALIVE
int WasmDevRoomSecrets(void) {
  if (!DevTeleport_Gate()) return 0;
  g_secrets[0] = 0;
  if (!player_is_indoors) return (int)(uintptr_t)g_secrets;
  const uint8 *from = GbaAlttp_GetRoomSecrets(dungeon_room_index);
  if (!from) from = kDungeonSecrets + WORD(kDungeonSecrets[dungeon_room_index * 2]);
  from = GameHook_RoomSecrets(dungeon_room_index, from);
  uint8 count = 0;
  for (; count < kSecretCap && WORD(from[0]) != 0xffff; from += kSecretBytes)
    memcpy(g_secrets + 1 + count++ * kSecretBytes, from, kSecretBytes);
  g_secrets[0] = count;
  return (int)(uintptr_t)g_secrets;
}

EMSCRIPTEN_KEEPALIVE
int WasmDevPitRoom(void) {
  if (!DevTeleport_Gate() || !player_is_indoors || Dungeon_IsPitThatHurtsPlayer()) return -1;
  return (dungeon_room_index & 0xff00) | dung_hdr_travel_destinations[0];
}

EMSCRIPTEN_KEEPALIVE
int WasmDevWhirlpoolScreen(void) {
  if (!DevTeleport_Gate() || player_is_indoors) return -1;
  for (int i = 0; i < kWhirlpoolAreas_SIZE / 2; i++) {
    if (kWhirlpoolAreas[i] != overworld_screen_index) continue;
    int row = (kBirdTravel_LinkYCoord[i + kWhirlpoolTravel] >> 9) & 7;
    int col = (kBirdTravel_LinkXCoord[i + kWhirlpoolTravel] >> 9) & 7;
    return (kBirdTravel_ScreenIndex[i + kWhirlpoolTravel] & 0x40) | row << 3 | col;
  }
  return -1;
}
