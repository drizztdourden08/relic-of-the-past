/* @layer renderer-app @kind logic */
import type { SeedTwists } from '@rotp/randomizer';

const createSeedArenasNow = () => {
  let arenas: SeedTwists['bossArenas'];
  return {
    set: (next: SeedTwists['bossArenas']): void => { arenas = next; },
    get: (): SeedTwists['bossArenas'] => arenas,
  };
};

const seedArenasNow = createSeedArenasNow();

export { seedArenasNow };
