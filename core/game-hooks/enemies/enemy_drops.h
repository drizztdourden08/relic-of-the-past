/* @layer core-game-hooks @kind native */
// What beaten enemies and pulled trees leave behind, from the seed (enemy_drops.c).
#ifndef ENEMIES_ENEMY_DROPS_H
#define ENEMIES_ENEMY_DROPS_H

#include "src/types.h"

// Entry |at| of the game's list of drops: seven packs of eight. |vendored| when the seed left it alone.
uint8 GameHook_DropAt(uint8 at, uint8 vendored);

// Whether an enemy with |pack| leaves something. |vendored| is the game's own answer to |roll|.
bool GameHook_PackDrops(uint8 pack, uint8 roll, bool vendored);

// A find of a pulled tree or of the digging game. |vendored| when the seed left them alone, 0 for none.
uint8 GameHook_GroundFind(uint8 vendored);

#endif  // ENEMIES_ENEMY_DROPS_H
