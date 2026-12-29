/* @layer core-game-hooks @kind native */
// Play together, level 2: progress shared between games. The host compares this game's progress with
// everybody's, and hands over what is missing here (shared_progress.c). Rooms, their chests and doors have a
// live copy beside the saved one, so what a partner did in the room this player stands in is kept apart until
// the room is left, and shown in it where the game knows how (shared_progress_room.c).
//
// Everything answers to the gate below. Clear, nothing is read, no byte changes and every call is refused;
// Vanilla Safe strips it (GameHook_ParityMask).
#ifndef GAME_HOOKS_SHARED_PROGRESS_H
#define GAME_HOOKS_SHARED_PROGRESS_H

#include "src/types.h"

// The top bit of the WRAM gate word kRam_Features5; the bits below it are listed in features.h.
enum { kSharedProgress_Gate = 1u << 31 };

bool SharedProgress_Open(void);
// Normal play with nothing under way: no menu, text, load, scroll, fall, receipt or item in use.
bool SharedProgress_Quiet(void);

// Room |room|'s flags word as the player sees it now: the saved one, and the live one for a loaded room.
uint16 SharedRoom_Word(int room);
// The flags of the loaded room that this game set itself or found on loading it, or -1 outside a room.
int SharedRoom_Live(void);
// Adds |bits| to it. For the loaded room they also wait beside the live copy (GameHook_SharedRoomFlags).
void SharedRoom_Add(int room, uint16 bits);
// Opens one chest or door of the loaded room that a partner opened. Called once a frame.
void SharedRoom_FrameEnd(void);

// The item of the screen that flag |bits| marks as taken goes from the ground (shared_progress_pickups.c). |half|
// is the half of the room it lies in, -1 outdoors. True when there was one.
bool SharedPickup_Remove(int half);

// The flags partners added to |room| while it is loaded. Dung_SaveDataForCurrentRoom writes the live copy
// over the saved word, and these with it, so leaving the room loses nothing.
uint16 GameHook_SharedRoomFlags(int room);
// After every game frame (GameHook_ModuleFrameEnd).
void GameHook_SharedProgressFrameEnd(void);

#endif  // GAME_HOOKS_SHARED_PROGRESS_H
