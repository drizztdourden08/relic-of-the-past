/* @layer core-game-hooks @kind native */
// Where a cloud lies over what the ground layer draws in front of figures: crowns, roofs, ledges.
#ifndef GAME_HOOKS_FLUID_SMOKE_COVER_H
#define GAME_HOOKS_FLUID_SMOKE_COVER_H

#include "smoke.h"

// Set in a pixel of the picture that shows over everything of the ground layer.
enum { kSmoke_Over = 0x80 };

void SmokeCover_Mark(const Ppu *ppu, const SmokeWish *wish, uint8 *pixels);

#endif  // GAME_HOOKS_FLUID_SMOKE_COVER_H
