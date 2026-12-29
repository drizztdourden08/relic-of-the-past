/* @layer core-game-hooks @kind native */
// The lines a seed puts in place of the telepathic tiles' own (telepathic_hints.c).
#ifndef TELEPATHIC_HINTS_H
#define TELEPATHIC_HINTS_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features4. The bits below it are listed in
// features.h, flute_dig_spot.h and minigames/seed_tables.h (bit 19 is kFeatures4_ClearOldRoomEnemies);
// GameHook_ParityMask strips this one under Vanilla Safe.
enum { kTelepathicHints_Gate = 1u << 20 };

// The dialogue line a text box reads for message |index|: the seed's when one is armed for it, else
// |index| itself (messaging.c, Text_LoadCharacterBuffer).
int GameHook_TelepathicHint(int index);

#endif  // TELEPATHIC_HINTS_H
