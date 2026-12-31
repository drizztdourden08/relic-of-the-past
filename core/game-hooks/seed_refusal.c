/* @layer core-game-hooks @kind native */
// What the core refuses of a seed. A setter that has no room for an entry, or does not know its item,
// says so here, and the host tells the player. A line in the log alone is not enough: the seed promised
// that check. Only a setter of a seed calls in, so the unmodified game never does.
#include "game_hooks_internal.h"
#include "seed_refusal.h"

int SeedRefusal_Tell(SeedTable table) {
  EM_ASM({
    if (typeof window !== 'undefined' && window.__onSeedTableRefused) {
      window.__onSeedTableRefused($0);
    } }, (int)table);
  return 0;
}
