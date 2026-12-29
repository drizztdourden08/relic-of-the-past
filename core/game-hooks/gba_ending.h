/* @layer core-game-hooks @kind native */
#ifndef ZELDA3_GBA_ENDING_H_
#define ZELDA3_GBA_ENDING_H_

#include "src/types.h"

// The cartridge's own ending after the last boss of the extra dungeon (gba_ending.c).
// PlaysAfterWin is the one place that decides what the win leads to: the ending in a normal
// file, nothing more in a randomizer file. Run is the credits module's hook; false leaves the
// frame to the engine.
bool GbaAlttp_Ending_PlaysAfterWin(void);
void GbaAlttp_Ending_Start(void);
bool GbaAlttp_Ending_Run(void);
// The cartridge's staff roll after that ending (gba_staff_roll.c): the uploads of the next line,
// written at |dst|, or NULL for the engine's own list; and whether the credits keep the US letters,
// which the cartridge's text names, under another language's screens.
uint16 *GbaAlttp_StaffRollLine(uint16 *dst);
bool GbaAlttp_CreditsUseUsFont(void);

#endif
