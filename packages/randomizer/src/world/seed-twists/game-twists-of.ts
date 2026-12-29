/* @layer shared-game @kind logic */
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { groveGamesOfSeed } from '../grove';
import { changesMinigames } from '../minigames/settings/changes-minigames';
import { minigameSettingsOf } from '../minigames/settings';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const gameTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const fluteDigSpot = fluteDigSpotOfSeed(seed, values);
  const groveGames = groveGamesOfSeed(seed, values);
  const minigames = minigameSettingsOf(values);
  return {
    ...(fluteDigSpot === undefined ? {} : { fluteDigSpot }),
    ...(changesMinigames(minigames) ? { minigames } : {}),
    ...(fourSwordPalaceOf(values) ? { fourSwordPalace: true } : {}),
    ...(groveGames === undefined ? {} : { groveGames }),
  };
};

export { gameTwistsOf };
