/* @layer core-game-hooks @kind native */
// The digging game's odds and number of digs, drawn by a seed (digging_game.c).
#ifndef DIGGING_GAME_H
#define DIGGING_GAME_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features4. The bits below it are listed in
// features.h and flute_dig_spot.h; GameHook_ParityMask strips this one under Vanilla Safe.
enum { kDiggingGame_Gate = 1u << 18 };

// True when dig number |digs| of the running game gives the main prize, once the dig has rolled the
// main prize's slot (player.c, DiggingGameGuy_AttemptPrizeSpawn).
bool GameHook_DiggingGameWins(uint8 digs);

#endif  // DIGGING_GAME_H
