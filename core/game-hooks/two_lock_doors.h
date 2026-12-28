/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_TWO_LOCK_DOORS_H
#define GAME_HOOKS_TWO_LOCK_DOORS_H

#include "src/types.h"

uint8 GameHook_RoomDoorLock(uint16 room, uint8 direction, uint8 door_type);
uint8 GameHook_DoorLock(int slot, uint8 door_type);

#endif  // GAME_HOOKS_TWO_LOCK_DOORS_H
