/* @layer core-game-hooks @kind native */
// The gate every minigame of a seed shares. No gate bit is left for a feature of its own, so one bit
// says "the seed's tables count", and each game stays the original while its own table is empty.
#ifndef MINIGAMES_SEED_TABLES_H
#define MINIGAMES_SEED_TABLES_H

#include "digging_game.h"

enum { kSeedTables_Gate = kDiggingGame_Gate };

#endif  // MINIGAMES_SEED_TABLES_H
