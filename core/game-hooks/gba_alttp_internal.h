/* @layer core-game-hooks @kind native */
/**
 * Shared internals for the optional second-cartridge files.
 *
 * The supplement's assets and the room lookup are needed by every part of the feature (room
 * loading, graphics, palettes), so they live here instead of being duplicated per file.
 */
#ifndef ZELDA3_GBA_ALTTP_INTERNAL_H_
#define ZELDA3_GBA_ALTTP_INTERNAL_H_

#include "gba_alttp.h"
#include "src/zelda_rtl.h"

/** One asset of the supplement container, as a block. */
MemBlk GbaAlttpAsset(int index);

/** Index of a room within this dungeon's room list, or -1 when it is not one of ours. */
int GbaAlttpFindRoom(uint16 room);

/**
 * Copy the current room's own background tiles over a block of 32-byte tiles that starts at
 * tile `block_first` and holds `block_count` tiles. Rooms on the shared tile set change nothing.
 */
void GbaAlttpPatchRoomTiles(uint8 *block, int block_first, int block_count);

/** The 32 bytes of one background tile as the current room draws it. */
const uint8 *GbaAlttpRoomTile(int tile);

/** Bring the uploaded background tiles in line with the room being loaded. */
void GbaAlttpSyncRoomTiles(void);

#endif  // ZELDA3_GBA_ALTTP_INTERNAL_H_
