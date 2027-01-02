/* @layer core-game-hooks @kind native */
// Room and walls for a statue Link holds (statue_room.c), used by statue_hold.c.
#pragma once

#include "src/types.h"
#include "src/variables.h"

enum { kSpriteSlots = 16 };

int Statue_Gap(int a, int b);
// The slot holds a statue that stands in the room.
bool Statue_IsHere(int k);
// Room for one pixel along one axis, from a place the statue stands on or is about to.
bool Statue_HasRoom(int k, int x, int y, int dx, int dy);
// Another statue stands where Link would step while he holds this one.
bool Statue_StopsLink(int k, int dx, int dy);
