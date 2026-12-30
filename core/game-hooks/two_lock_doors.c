/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

enum {
  kDoorDirection_South = 1,
  kDoorDirectionMask = 3,
  kDoorLock_SmallKey = 0x1c,
  kDoorLock_BigKey = 0x1e,
};

static const uint8 kRoomsWithTwoLockDoor[] = {0x14, 0x5b, 0x99, 0xa2, 0xa8, 0xbc};

static bool HasTwoLockDoor(uint16 room) {
  for (size_t i = 0; i < sizeof(kRoomsWithTwoLockDoor); i++) {
    if (kRoomsWithTwoLockDoor[i] == room) return true;
  }
  return false;
}

uint8 GameHook_RoomDoorLock(uint16 room, uint8 direction, uint8 door_type) {
  if (door_type != kDoorLock_SmallKey || direction != kDoorDirection_South) return door_type;
  if (!(enhanced_features3 & kFeatures3_DungeonItemGrants)) return door_type;
  return HasTwoLockDoor(room) ? kDoorLock_BigKey : door_type;
}

uint8 GameHook_DoorLock(int slot, uint8 door_type) {
  return GameHook_RoomDoorLock(GameHook_RoomInPlay(), dung_door_direction[slot] & kDoorDirectionMask, door_type);
}
