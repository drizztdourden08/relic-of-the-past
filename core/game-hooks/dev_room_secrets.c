/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "gba_alttp.h"

enum { kSecretBytes = 3, kSecretCap = 64 };

static uint8 g_secrets[1 + kSecretCap * kSecretBytes];

EMSCRIPTEN_KEEPALIVE
int WasmDevRoomSecrets(void) {
  if (!DevTeleport_Gate()) return 0;
  g_secrets[0] = 0;
  if (!player_is_indoors) return (int)(uintptr_t)g_secrets;
  const uint8 *from = GbaAlttp_GetRoomSecrets(dungeon_room_index);
  if (!from) from = kDungeonSecrets + WORD(kDungeonSecrets[dungeon_room_index * 2]);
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
