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

/** A shield eater took the player's shield of this level for good. */
void GbaAlttpShieldTaken(uint8 level);

/** The gatekeeper's offer: its message, the price that message names and the price asked now.
 *  False outside the extra dungeon. */
bool GbaAlttpGatekeeperOffer(uint16 *entry, int *named_price, int *asked_price);

/** Serves the gatekeeper's offer with the asked price when it is not the named one. */
void GbaAlttpServeGatekeeperOffer(MemBlk *text);

/** True for the first byte of a two-byte letter of a Japanese set. */
bool GbaAlttpTextIsWideLead(uint8 c);

/** Bytes of the letter or command at |at| in a line with no dictionary words. */
int GbaAlttpTextTokenSize(const uint8 *at);

/** Breaks the row that holds the letter at |changed_at| when it passes the edge of the text
 *  box. Returns the line's new length. */
int GbaAlttpFitTextRow(uint8 *line, int length, int capacity, int changed_at);

#endif  // ZELDA3_GBA_ALTTP_INTERNAL_H_
