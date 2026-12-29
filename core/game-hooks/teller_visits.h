/* @layer core-game-hooks @kind native */
// A visit to a fortune teller the seed's own plan runs (teller_visits.c).
#ifndef TELLER_VISITS_H
#define TELLER_VISITS_H

#include "src/types.h"

// Runs the fortune teller in slot |k| for one frame. False leaves him to the vendored code.
bool GameHook_TellerVisit(int k);

// The vendored reading: its line, chosen by what the file still lacks (sprite_main.c).
void FortuneTeller_PerformPseudoScience(int k);

#endif  // TELLER_VISITS_H
