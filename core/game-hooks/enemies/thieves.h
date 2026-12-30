/* @layer core-game-hooks @kind native */
// The thieves that run into Link and make off with what falls out (thieves.c).
#ifndef ENEMIES_THIEVES_H
#define ENEMIES_THIEVES_H

#include "src/types.h"

// After the game loaded the properties of sprite |k|: a thief that can be beaten gets its health.
void GameHook_PrepareThief(int k);

// The damage class of a blow on sprite |k|: a thief that can be beaten takes what a small enemy takes.
uint8 GameHook_ThiefBlowClass(int k, uint8 vendored);

// Thief |k| ran into Link. True when the seed says what falls out and it did.
bool GameHook_ThiefTakes(int k);

// Whether a thief picks up sprite |j|. The game's three kinds always, the bigger ones of a seed too.
bool GameHook_ThiefWants(int j, bool vendored);

#endif  // ENEMIES_THIEVES_H
