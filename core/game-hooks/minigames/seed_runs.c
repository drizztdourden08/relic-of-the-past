/* @layer core-game-hooks @kind native */
#include "../game_hooks_internal.h"
#include "seed_tables.h"

// A session opens at least one of the seams that hand its items over, also when no table is armed.
bool SeedRuns(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0 || GrantSeamOpen();
}
