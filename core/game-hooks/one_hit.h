/* @layer core-game-hooks @kind native */
// One hit ends it (one_hit.c): the seams of the game's own damage, falls and fairies.
#ifndef ONE_HIT_H
#define ONE_HIT_H

#include "src/types.h"

// The damage Link takes: all he has left where one hit counts, |dmg| everywhere else.
uint8 GameHook_OneHitDamage(uint8 dmg);

// What a fall into a pit without a floor below costs.
uint8 GameHook_OneHitFall(uint8 dmg);

// True while a fairy in a bottle must not save him from that hit.
bool GameHook_OneHitKeepsFairy(void);

void OneHit_FrameEnd(void);

#endif  // ONE_HIT_H
