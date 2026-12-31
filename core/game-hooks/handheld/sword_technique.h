/* @layer core-game-hooks @kind native */
// The sword technique: a sword held past the spin attack's chime chimes again, and the spin that
// follows takes the sword button for more turns, each paid with magic (kHandheld_SwordTechnique).
//
// Three ways lead to it: the last riddle of the lumberjack, the Master Sword, or no condition at
// all. The last two need no second cartridge. With the option off nothing here does anything.
#ifndef SWORD_TECHNIQUE_H
#define SWORD_TECHNIQUE_H

#include "src/types.h"

/** The values of kHandheld_SwordTechnique, in the order of the option's choices. */
enum {
  kTechnique_Off,
  kTechnique_Learned,
  kTechnique_MasterSword,
  kTechnique_FromStart,
};

/** True while the player can use it. The one place that decides this. */
bool SwordTechnique_IsKnown(void);

/** Notes on the file that it was taught. */
void SwordTechnique_Learn(void);

// ─── Call sites: player.c. Without the technique they do nothing, and the answers are false. ───

/** The sword held: charges on past the spin attack's count. */
void SwordTechnique_Charge(void);
/** A charged sword let go: notes whether the charge went past the second chime. */
void SwordTechnique_Release(void);
/** The spin broken off by a hit. */
void SwordTechnique_Stop(void);
/** One frame of the spin. True when it moved Link, so the spin's own standing frame must not run. */
bool SwordTechnique_Move(void);
/** The spin's last step. True when one more turn was bought, so the spin must not end. */
bool SwordTechnique_Again(void);

#endif  // SWORD_TECHNIQUE_H
