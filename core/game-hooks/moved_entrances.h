/* @layer core-game-hooks @kind native */
// The entrances of a seed that lead elsewhere (moved_entrances.c).
#ifndef MOVED_ENTRANCES_H
#define MOVED_ENTRANCES_H

#include "src/types.h"

// The entrance behind a door of the overworld. |door| is the number the game's own table gives it.
uint8 GameHook_EntranceBehind(uint8 door);

// Frame end (GameHook_ModuleFrameEnd): the door Link went through is a door he knows from now on.
void MovedEntrances_FrameEnd(void);

// Before the overworld loads: Link comes out of the door that leads to the place he leaves.
void GameHook_LeaveByMovedDoor(void);

// The game shuts the big door of Agahnim's tower for good once he is beaten. When another place lies
// behind it, that place would be lost, so the door keeps opening.
bool GameHook_TowerDoorOpens(void);

// The world bit after Agahnim's warp. The game flips it, which is wrong for a tower entered from the
// Dark World: the warp always ends on the pyramid.
uint8 GameHook_WorldAfterAgahnim(uint8 flipped);

// Where a place stands now. |place| is its entrance number.
typedef struct {
  bool moved;   // another door leads to it
  bool known;   // Link has gone through that door
  bool dark;    // the door is in the Dark World
  uint16 x, y;  // the door, in pixels of its world
} MovedPlace;

MovedPlace MovedEntrances_Find(uint8 place);

// ─── The dungeon marks of the world map (map_moved_marks.c) ───
// Whether the mark of the running story stage must not show: no door to its dungeon is known, or the
// door is not in the world this map shows.
bool MapMark_IsUnknown(int mark);
bool MapMark_IsInOtherWorld(int mark);

// Moves a mark to the door of its dungeon. Answers false and changes nothing when it did not move.
bool MapMark_FindDoor(int mark, uint16 *x, uint16 *y, bool *dark);

// The spot the game's own map is about to place: the mark asked for last stands at its door.
void GameHook_MapMarkSpot(uint16 *x, uint16 *y);
void MapMark_IsNext(int mark);

#endif  // MOVED_ENTRANCES_H
