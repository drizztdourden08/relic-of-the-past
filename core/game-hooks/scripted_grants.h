/* @layer core-game-hooks @kind native */
// Grants a script makes without a chest, where a seed can put another item (scripted_grants.c).
#ifndef SCRIPTED_GRANTS_H
#define SCRIPTED_GRANTS_H

#include "src/types.h"

// Whether the cave bat's grant was already substituted (ungated read of the
// completion bit: once the check's item went out, the bat stays closed).
bool GameHook_BatGrantTaken(void);

// Bat seam: true when the meter-upgrade moment of sprite |k|'s cutscene was
// substituted. The hook advances the cutscene state itself; the caller returns.
bool GameHook_OverrideBatGrant(int k);

// Painting seam: true when the seed owns the pull in the eastern house. The caller skips its rupee.
bool GameHook_PaintingGrant(void);

#endif  // SCRIPTED_GRANTS_H
