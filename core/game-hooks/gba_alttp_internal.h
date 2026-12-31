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
#include "src/sprite.h"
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

/** Stack a room's three layers onto the engine's two map buffers (gba_baked_layers.c). */
void GbaAlttpFoldLayers(const uint8 *header, const uint16 *bottom, const uint16 *middle, const uint16 *top);

/** A shield eater took the player's shield of this level for good. */
void GbaAlttpShieldTaken(uint8 level);

/** The shelf with the mirror shield: the received item's picture with |around| (price, shadow). */
void GbaAlttpDrawMirrorShelf(int k, uint8 item, const DrawMultipleData *around, int count);

/** The gatekeeper's offer: its message, the price that message names and the price asked now.
 *  False outside the extra dungeon. */
bool GbaAlttpGatekeeperOffer(uint16 *entry, int *named_price, int *asked_price);

/** Serves the gatekeeper's offer with the asked price when it is not the named one. */
void GbaAlttpServeGatekeeperOffer(MemBlk *text);
/* The index to show for a message number of the cartridge (gba_dialogue.c). */
uint16 GbaAlttpCartridgeLine(uint16 entry);

/** True for the first byte of a two-byte letter of a Japanese set. */
bool GbaAlttpTextIsWideLead(uint8 c);

/** Bytes of the letter or command at |at| in a line with no dictionary words. */
int GbaAlttpTextTokenSize(const uint8 *at);

/** Breaks the row that holds the letter at |changed_at| when it passes the edge of the text
 *  box. Returns the line's new length. */
int GbaAlttpFitTextRow(uint8 *line, int length, int capacity, int changed_at);

/** Writes the eight property bytes of an added sprite, as the cartridge's tables have them. */
void GbaAlttpApplyProperties(int k, const uint8 *property);

/** The same for a person, who also stops projectiles and is nudged to his spot. */
void GbaAlttpPersonPrep(int k, const uint8 *property, uint8 x_nudge);

/** Draws a person from five-byte parts (x, y, tile and flags word, size) with his shadow. */
void GbaAlttpPersonDraw(int k, const uint8 *part_bytes, int count);

/** True when the people and pictures the cartridge adds to base rooms exist. */
bool GbaAlttpQuestOn(void);

/** The cartridge's sprite list of a base room it changes, or NULL for the room's own. */
const uint8 *GbaAlttpQuestRoomSprites(uint16 room);

/** Takes a person of such a room away when the riddles were switched off while he stood there.
 *  False when he may stay. */
bool GbaAlttpQuestGuestLeaves(int k);

/** The riddle quest's giver, hosted by the gatekeeper's engine type. False when the sprite
 *  is not him. */
bool GbaAlttpLumberjackPrep(int k);
bool GbaAlttpLumberjackMain(int k);

/** The carvings the riddle quest leaves in the player's house, hosted by the same engine
 *  type. False when the sprite is not one of them. */
bool GbaAlttpCarvingsPrep(int k);
bool GbaAlttpCarvingsMain(int k);

/** Draws the water of the room being left on a frame of the scroll. Nothing on any other frame. */
struct Ppu;
void GbaAlttpDrawLeftWater(struct Ppu *ppu);

/** Frames a creature let go cannot be caught again, from the cartridge. */
int GbaAlttpRiddleCatchCooldown(void);

/** Starts the hold-up of a gift that is no item of the base game, through an item it is held
 *  up like. False when no hold-up could start. */
bool GbaAlttpHoldUpPicture(uint8 carrier, MemBlk picture);
bool GbaAlttpHoldUpSword(uint8 carrier, const uint8 *graphic_of_level);

/** Writes the gift's picture again while its hold-up lives. */
void GbaAlttpKeepHeldPicture(uint8 carrier, MemBlk picture);

/** True at the frame the base game shows a held item's text, and when no hold-up lives. */
bool GbaAlttpHeldAtMessagePoint(uint8 carrier);

#endif  // ZELDA3_GBA_ALTTP_INTERNAL_H_
