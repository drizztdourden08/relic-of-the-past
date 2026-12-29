/* @layer shared-game @kind logic */
import { gameTwistsOf } from './game-twists-of';
import { worldTwistsOf } from './world-twists-of';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => ({
  ...gameTwistsOf(seed, values),
  ...worldTwistsOf(seed, values),
});

export { seedTwistsOf };
