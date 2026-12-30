/* @layer core-game-hooks @kind native */
// What a trap shows once Link has it: the start he gives (trap_start.c) and the picture he then holds up
// (trap_reveal_art.c).
#ifndef TRAPS_TRAP_REVEAL_H
#define TRAPS_TRAP_REVEAL_H

#include "src/types.h"
#include "traps/seed_traps.h"

// Pictures move between two drawings.
enum { kTrapDrawings = 2 };

// Draws drawing |step| of the picture of |kind| as the four 4bpp tiles of the decode slot, on sprite row 4.
void TrapReveal_Draw(TrapKind kind, int step, uint8 *tiles);

// The receipt of a trap just appeared: Link starts before he holds anything up.
void TrapStart_Begin(void);
// The receipt is gone, also when a save was loaded in the middle: the start ends with it.
void TrapStart_End(void);
// Holds receipt |k| back while he starts. True as long as it shows nothing yet.
bool TrapStart_Holds(int k);
// The pose of the start, in place of the one the game picked. True when it changed it.
bool TrapStart_Pose(uint8 *pose, uint8 *frame);

#endif  // TRAPS_TRAP_REVEAL_H
