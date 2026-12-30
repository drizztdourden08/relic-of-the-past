/* @layer core-game-hooks @kind native */
#ifndef DEAD_END_GUARD_H
#define DEAD_END_GUARD_H

#include "src/types.h"

// Call site: HandleDoorTransitions (player.c), before a door moves the screen inside the room.
bool GameHook_DoorWaitsForPotion(void);

// Call sites: the warp plate (player.c) and Mirror_SaveRoomData (dungeon.c).
bool GameHook_RoomNoLongerPlays(void);

// Call site: OverworldHandleTransitions (overworld.c). area: the area behind the edge, without the world bit.
bool GameHook_FadeWaitsForPotion(uint8 area);

#endif  // DEAD_END_GUARD_H
