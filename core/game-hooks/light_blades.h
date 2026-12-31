/* @layer core-game-hooks @kind native */
// The two halves of the picture of grass the game lays over Link's feet in tall grass.
#ifndef GAME_HOOKS_LIGHT_BLADES_H
#define GAME_HOOKS_LIGHT_BLADES_H

#include "src/types.h"

// Whether a slot of Link's holds them now and the host has asked to leave them out.
bool LightBlades_AreHidden(const OamEnt *entry);

#endif  // GAME_HOOKS_LIGHT_BLADES_H
