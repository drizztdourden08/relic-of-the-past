/* @layer core-game-hooks @kind native */
// Rooms that a mod brought along and that are gone now (missing_room.c).
//
// The answers below are NULL for every room that has data, so the caller goes on as always.
#ifndef GAME_HOOKS_MODS_MISSING_ROOM_H
#define GAME_HOOKS_MODS_MISSING_ROOM_H

#include "src/types.h"

const uint8 *MissingRoom_Header(uint16 room);
const uint16 *MissingRoom_Doors(uint16 room);
const uint8 *MissingRoom_Sprites(uint16 room);
const uint8 *MissingRoom_Secrets(uint16 room);

// dungeon.c GetDungeonRoomLayout: the room whose walls and floor are drawn for |room|, itself when it has any.
int GameHook_LaidOutRoom(int room);

// Before a frame of the game: a player in such a room, or on his way to one of its entrances, goes to his
// starting point.
void MissingRoom_FrameStart(void);

#endif  // GAME_HOOKS_MODS_MISSING_ROOM_H
