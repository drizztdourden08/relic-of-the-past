/* @layer core-game-hooks @kind native */
// The doors of the overworld, one per spot of the game's own table (door_spots.c).
#ifndef DOOR_SPOTS_H
#define DOOR_SPOTS_H

#include "src/types.h"

enum { kDoorSpots = 130,
       kNoSpot = 0xff };

// The entrance a spot leads to in the original game, the room behind it and the area it stands in.
uint8 DoorSpot_Entrance(int spot);
uint16 DoorSpot_Room(int spot);
uint8 DoorSpot_Area(int spot);

// The door itself, in pixels of its world.
void DoorSpot_Place(int spot, uint16 *x, uint16 *y);

// The one number of a door that has two spots.
int DoorSpot_Same(int spot);

// The spot Link came in by, from what the game keeps for the way out. kNoSpot when that names none.
int DoorSpot_CameBy(void);

// Whether the game leaves this room by what it kept on the way in, and by no exit of its own.
bool DoorSpot_KeepsTheWayOut(uint16 room);

#endif  // DOOR_SPOTS_H
