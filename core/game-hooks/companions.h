/* @layer core-game-hooks @kind native */
#ifndef COMPANIONS_H
#define COMPANIONS_H

#include "src/types.h"

// In a seed nobody who follows Link keeps him out of a place (companions.c).

// Whether the door before Link opens with the one who follows him: |vendored|, or yes when that one can wait
// outside. Call site: overworld.c, Overworld_UseEntrance.
bool GameHook_CompanyLetsIn(bool vendored);

// Whether the digging game is offered: |vendored|, that is to a player alone, or also to one whose company
// can look on. Call site: sprite_main.c, Sprite_D5_DigGameGuy.
bool GameHook_CompanyLooksOn(bool vendored);

// Once a frame, with the module of the frame before.
void Companions_FrameEnd(uint8 module_before);

#endif  // COMPANIONS_H
