/* @layer core-game-hooks @kind native */
// The entrances of a seed that lead elsewhere (moved_entrances.c).
#ifndef MOVED_ENTRANCES_H
#define MOVED_ENTRANCES_H

#include "src/types.h"

// The entrance behind a door of the overworld. |spot| is its row in the game's own table of doors.
uint8 GameHook_EntranceBehind(int spot);

// Frame end (GameHook_ModuleFrameEnd): the door Link went through is a door he knows from now on.
void MovedEntrances_FrameEnd(void);

// Before the overworld loads: Link comes out of the door that leads to the place he leaves.
void GameHook_LeaveByMovedDoor(void);

// The area, or the world bit, of the place Link is in: where its own door stands, not the one he used.
// |vendored| is what the game asks and what holds while the door he used leads where it always did.
uint8 GameHook_AreaOfPlace(uint8 vendored);
uint8 GameHook_WorldOfPlace(uint8 vendored);

// The world bit after a fight with Agahnim, which always ends on the pyramid. The game flips it after the
// first and leaves it after the second, right only while each tower stands in its own world.
uint8 GameHook_WorldAfterAgahnim(uint8 vendored);

// Where a place stands now. |place| is the spot of its own door (door_spots.h).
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

// The game's own map asks for each mark before it draws it: whether to skip it, because its door is not
// known or stands in the other world. The spot it places next is then the door of that mark.
bool GameHook_MapMarkElsewhere(int mark);
void GameHook_MapMarkSpot(uint16 *x, uint16 *y);

#endif  // MOVED_ENTRANCES_H
