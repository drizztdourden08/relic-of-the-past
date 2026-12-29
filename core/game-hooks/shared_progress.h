/* @layer core-game-hooks @kind native */
// Play together, level 2: progress shared between games. The host compares this game's progress with
// everybody's, and hands over what is missing here (shared_progress.c). Rooms, their chests and doors have a
// live copy beside the saved one, so what a partner did in the room this player stands in is kept apart until
// the room is left, and shown in it at once (shared_progress_room.c, shared_progress_draw.c). Outdoors the
// loaded area's map is changed the same way (shared_progress_area.c).
//
// Everything answers to the gate below. Clear, nothing is read, no byte changes and every call is refused;
// Vanilla Safe strips it (GameHook_ParityMask).
#ifndef GAME_HOOKS_SHARED_PROGRESS_H
#define GAME_HOOKS_SHARED_PROGRESS_H

#include "src/types.h"

// The top bit of the WRAM gate word kRam_Features5; the bits below it are listed in features.h.
enum { kSharedProgress_Gate = 1u << 31 };

// The places of the block the host reads and of the steps it sends. The TypeScript side spells the same numbers
// (packages/play-together/src/progress/progress.constants.ts).
enum {
  kShared_SaveBytes = 0x500,  // the save block as it is
  kShared_LoadedAt = 0x500,   // four words: the loaded room, its own flags, the loaded area, its open secrets
  kShared_BankAt = 0x600,     // the rooms of the extra dungeon, then that dungeon's flags
  kShared_BankFlagsAt = 0x800,
  kShared_ValuesAt = 0x900,  // what the save keeps in a form that is not a plain value (shared_progress_values.c)
  kShared_ValuesEnd = 0x918,
  kShared_ReadBytes = 0x920,
  kShared_SecretsAt = 0xa00,  // steps only: a word for each outdoor area
  kShared_StepsEnd = 0xb00,
  kShared_NoPlace = 0xffff,
};

// What a step does with its value.
enum {
  kSharedStep_Or = 0,
  kSharedStep_Set = 1,
  kSharedStep_Add = 2,  // a signed change
  kSharedStep_Kinds = 3,
};

bool SharedProgress_Open(void);
// Normal play with nothing under way: no menu, text, load, scroll, fall, receipt or item in use.
bool SharedProgress_Quiet(void);
// Redoes what the game derives from the inventory byte |byte|, when it is one.
void SharedProgress_AfterWrite(const uint8 *byte);

// The values of the block, |out| being its first (shared_progress_values.c).
void SharedValues_Read(uint8 *out);
void SharedValues_Write(uint8 kind, uint8 value, int at);

// Room |room|'s flags word as the player sees it now: the saved one, and the live one for a loaded room.
uint16 SharedRoom_Word(int room);
// The flags of the loaded room that this game set itself or found on loading it, or -1 outside a room.
int SharedRoom_Live(void);
// Adds |bits| to it. For the loaded room they also wait beside the live copy (GameHook_SharedRoomFlags).
void SharedRoom_Add(int room, uint16 bits);
// Opens one chest or door of the loaded room that a partner opened. Called once a frame.
void SharedRoom_FrameEnd(void);

// Opens chest |chest| or door |door| of the loaded room in one frame, without the game's animation.
void SharedDraw_OpenChest(int chest);
void SharedDraw_OpenDoor(int door);
// True for a door kind that SharedDraw_OpenDoor knows.
bool SharedDraw_KnowsDoor(int door);

// Outdoors: the loaded area, or kShared_NoPlace, and the hidden ways that lie open in it, one bit each in the
// order of the area's own list.
uint16 SharedArea_Loaded(void);
uint16 SharedArea_Secrets(void);
void SharedArea_OpenSecrets(int area, uint16 bits);
// The flags of |area| the game can draw. One it cannot would stop it, whoever sent it.
uint8 SharedArea_KnownFlags(int area);
// The flags |added| arrived for the loaded area.
void SharedArea_Flags(uint8 added);
void SharedArea_FrameEnd(void);

// The item of the screen that flag |bits| marks as taken goes from the ground (shared_progress_pickups.c). |half|
// is the half of the room it lies in, -1 outdoors. True when there was one.
bool SharedPickup_Remove(int half);

// The flags partners added to |room| while it is loaded. Dung_SaveDataForCurrentRoom writes the live copy
// over the saved word, and these with it, so leaving the room loses nothing.
uint16 GameHook_SharedRoomFlags(int room);
// After every game frame (GameHook_ModuleFrameEnd).
void GameHook_SharedProgressFrameEnd(void);

#endif  // GAME_HOOKS_SHARED_PROGRESS_H
