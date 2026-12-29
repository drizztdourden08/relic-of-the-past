/* @layer core-game-hooks @kind native */
// The gate every minigame of a seed shares. No gate bit is left for a feature of its own, so one bit
// says "the seed's tables count", and each game stays the original while its own table is empty.
#ifndef MINIGAMES_SEED_TABLES_H
#define MINIGAMES_SEED_TABLES_H

// Bit 18 of feature word 4.
enum { kSeedTables_Gate = 1 << 18 };

#endif  // MINIGAMES_SEED_TABLES_H
