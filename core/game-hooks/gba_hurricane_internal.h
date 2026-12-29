/* @layer core-game-hooks @kind native */
/**
 * The sword technique the riddle quest teaches, shared between its files: the charge, the turns
 * and their price (gba_hurricane_spin.c) and how Link moves while he turns (gba_hurricane_move.c).
 */
#ifndef ZELDA3_GBA_HURRICANE_INTERNAL_H_
#define ZELDA3_GBA_HURRICANE_INTERNAL_H_

#include "src/types.h"

// Bytes of kGbaAssetHurricaneSpin.
enum {
  kSpin_ClimbLast,
  kSpin_ChimeCount,
  kSpin_SparkleMask,
  kSpin_ReleaseAbove,
  kSpin_FirstStep,
  kSpin_LastStep,
  kSpin_RestartStep,
  kSpin_SwordFrames,
  kSpin_MagicCosts,
  kSpin_Pushes = kSpin_MagicCosts + 3,
  kSpin_Speeds = kSpin_Pushes + 4,
  kSpin_SlowSpeeds = kSpin_Speeds + 2,
  kSpin_RecordSize = kSpin_SlowSpeeds + 2,
};

/** Where the spin goes this frame: the pad, or with the pad at rest the way it already moves. */
void GbaHurricane_Steer(const uint8 *spin);
/** The speed that takes it there. */
void GbaHurricane_SetVelocity(const uint8 *spin);

#endif  // ZELDA3_GBA_HURRICANE_INTERNAL_H_
