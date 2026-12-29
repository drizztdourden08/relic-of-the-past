/* @layer core-game-hooks @kind native */
// Room patches: a door place of one room drawn as another door type (room_patch.c). Only the picture
// changes. The room's tilemap, its doors, its exits and its collision in WRAM stay the game's own.
#ifndef GAME_HOOKS_ROOM_PATCH_H
#define GAME_HOOKS_ROOM_PATCH_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features4, under the sprite packs' top bit. The bits
// below it are listed in features.h, flute_dig_spot.h and minigames/seed_tables.h; GameHook_ParityMask strips
// this one under Vanilla Safe.
enum { kRoomPatch_Gate = 1u << 30 };

// A quarter of the room's main layer has just been copied to the upload buffer
// (Dungeon_PrepareNextRoomQuadrantUpload); |quarter_cell| is the tilemap cell of its top-left corner.
// When a patch names this room, the buffer gets the quarter as the game's own door drawing leaves it
// with the patch's doors drawn. With the gate off or no patch for the room nothing is touched.
void GameHook_RoomPatchUpload(uint16 quarter_cell);

#endif  // GAME_HOOKS_ROOM_PATCH_H
