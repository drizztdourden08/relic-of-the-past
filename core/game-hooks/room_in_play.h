/* @layer core-game-hooks @kind native */
#ifndef ROOM_IN_PLAY_H
#define ROOM_IN_PLAY_H

#include "src/types.h"

// The room whose flags, chests, pots and drops the player deals with right now. In a seed that is the room that
// is loaded, everywhere else the number the game counts. Call sites: the places in dungeon.c and player.c that
// keep or give something by the room's number, and the seed tables of this folder.
uint16 GameHook_RoomInPlay(void);

#endif  // ROOM_IN_PLAY_H
