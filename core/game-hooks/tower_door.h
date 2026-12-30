/* @layer core-game-hooks @kind native */
// The big door of Agahnim's tower after he is beaten (tower_door.c).
#ifndef TOWER_DOOR_H
#define TOWER_DOOR_H

#include "src/types.h"

// Whether the door still opens for Link. |vendored| is the original answer: only before Agahnim falls.
bool GameHook_TowerDoorOpens(bool vendored);

#endif  // TOWER_DOOR_H
