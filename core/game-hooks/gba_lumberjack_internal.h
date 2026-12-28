/* @layer core-game-hooks @kind native */
/**
 * The person who gives the riddle quest, shared between his files: what he does
 * (gba_lumberjack.c) and what the cartridge says about him (gba_lumberjack_record.c).
 */
#ifndef ZELDA3_GBA_LUMBERJACK_INTERNAL_H_
#define ZELDA3_GBA_LUMBERJACK_INTERNAL_H_

#include "gba_alttp_internal.h"

// Bytes of his record, the first entry of kGbaAssetLumberjack.
enum {
  kLumberjack_PropertyBytes = 1,
  kLumberjack_NudgeByte = 9,
  kLumberjack_PartCountByte = 10,
  kLumberjack_CooldownByte = 11,
  kLumberjack_BasketCarrierByte = 12,
  kLumberjack_TechniqueCarrierByte = 13,
  kLumberjack_RoomWord = 14,
  kLumberjack_CarvingRiddles = 16,
  kLumberjack_TechniqueGraphics = 19,
  kLumberjack_TextWords = 24,
  kLumberjack_PartBytes = 46,
};

// His texts, in the order of the record's words.
enum {
  kLumberjackText_Closed,
  kLumberjackText_Offer,
  kLumberjackText_Declined,
  kLumberjackText_Accepted,
  kLumberjackText_Explain,
  kLumberjackText_Right,
  kLumberjackText_Carving,
  kLumberjackText_LastRight,
  kLumberjackText_Done,
  kLumberjackText_Wrong,
  kLumberjackText_Learned,
};

/** His record when the player is in his room, or NULL. */
const uint8 *GbaLumberjack_Here(void);

/** The index to show for one of his texts. */
uint16 GbaLumberjack_Text(const uint8 *record, int which);

/** The index to show for a riddle, counted from 1. */
uint16 GbaLumberjack_RiddleText(int riddle);

/** True for a riddle whose answer he carves. */
bool GbaLumberjack_IsCarvingRiddle(const uint8 *record, int riddle);

/** The picture of the basket he hands over. */
MemBlk GbaLumberjack_BasketPicture(void);

/** Puts the tiles of his parts into video memory. */
void GbaLumberjack_LoadTiles(void);

#endif  // ZELDA3_GBA_LUMBERJACK_INTERNAL_H_
