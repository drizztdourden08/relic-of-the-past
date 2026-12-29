/* @layer core-game-hooks @kind native */
/**
 * The Four Sword of the second cartridge's dungeon, shared between its files: the parts
 * (gba_sword_parts.c), the sword on an altar (gba_altar_sword.c) and the hold-up of a part
 * (gba_sword_receipt.c).
 */
#ifndef ZELDA3_GBA_SWORD_PARTS_H_
#define ZELDA3_GBA_SWORD_PARTS_H_

#include "gba_alttp_internal.h"

enum {
  kSwordPartCount = 4,
  kSwordPartsAll = 0x0f,
  kPalaceDone_LastFight = 0x10,
  // The items of the four parts in a randomizer file, in the free span above the prize ids.
  kSwordPartFirstId = 0x83,
  kSwordPartLastId = 0x86,
  kSwordRowColours = 16,
  kSwordOwnFirst = 9,
};

/** The part the current room's altar holds, 0 to 3, or -1 outside the four boss rooms. */
int GbaSwordParts_RoomPart(void);
/** True when this altar's sword was taken. */
bool GbaSwordParts_AltarEmptied(int part);
/** The player takes what stands on this altar, sprite |k|. */
void GbaSwordParts_TakeFromAltar(int k, int part);
/** The file now holds this part. */
void GbaSwordParts_Hold(int part);

/** Puts the sword on the current room's altar, as the cartridge's routine 0x080D5188. */
void GbaAltarSword_Spawn(void);
/** Runs the sword on the altar. */
void GbaAltarSword_Run(int k);
/** The sixteen colours of one sword, as the cartridge has them at 0x083BF978. */
const uint8 *GbaAltarSword_Colours(int part);
/** Shows one sword's colours in the sprite row the sword is drawn with. */
void GbaAltarSword_ShowColours(int part);
/** Gives the row back to the room once no sword is shown any more. */
void GbaAltarSword_FrameEnd(bool sword_held_up);

/** Link holds this part up. Returns the receipt the engine shows it as. */
uint8 GbaSwordReceipt_HoldUp(int part);

#endif  // ZELDA3_GBA_SWORD_PARTS_H_
