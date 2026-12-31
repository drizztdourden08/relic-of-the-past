/* @layer core-game-hooks @kind native */
// A table of a seed that the core could not take whole (seed_refusal.c).
#ifndef SEED_REFUSAL_H
#define SEED_REFUSAL_H

// The order is the one of SEED_TABLES (packages/game-core/src/seed-refusals/).
typedef enum SeedTable {
  kSeedTable_Items = 0,
  kSeedTable_Shops,
  kSeedTable_Ponds,
  kSeedTable_Minigames,
  kSeedTable_Pots,
  kSeedTable_Entrances,
  kSeedTable_Enemies,
  kSeedTable_Hints,
  kSeedTable_Start,
  kSeedTable_Maze,
  kSeedTable_Dig,
} SeedTable;

// Tells the host that an entry of |table| was refused. Always 0, so a setter can return it.
int SeedRefusal_Tell(SeedTable table);

#endif  // SEED_REFUSAL_H
