/* @layer core-game-hooks @kind native */
// The numbers of the sword technique, and what its two files share: the charge, the turns and
// their price (sword_technique.c) and how Link moves while he turns (sword_technique_move.c).
#ifndef SWORD_TECHNIQUE_INTERNAL_H
#define SWORD_TECHNIQUE_INTERNAL_H

#include "src/types.h"

enum {
  kTurn_ClimbLast = 95,    // the charge goes on up to here
  kTurn_ChimeCount = 96,   // and chimes a second time here
  kTurn_ReleaseAbove = 95,
  kTurn_SparkleMask = 7,
  kTurn_FirstStep = 3,     // the steps of the spin that take the button
  kTurn_LastStep = 11,
  kTurn_RestartStep = 3,
  kTurn_SwordFrames = 144,
  kTurn_Push = 24,         // the first push of a turn, sixteenths of a pixel a frame
  kTurn_Speed = 40,
  kTurn_DiagonalSpeed = 32,
  kTurn_SlowSpeed = 10,
  kTurn_StairsSpeed = 9,
};

/** Where the spin goes this frame: the pad, or with the pad at rest the way it already moves. */
void TechniqueMove_Steer(void);
/** The speed that takes it there. */
void TechniqueMove_SetVelocity(void);

#endif  // SWORD_TECHNIQUE_INTERNAL_H
