/* @layer shared-game @kind logic */
<<<<<<< HEAD
import { gameTwistsOf } from './game-twists-of';
import { worldTwistsOf } from './world-twists-of';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => ({
  ...gameTwistsOf(seed, values),
  ...worldTwistsOf(seed, values),
});
=======
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { bushesOfSeed } from '../bushes';
import { groveGamesOfSeed } from '../grove';
import { hidesMedallionSigns } from '../medallions';
import { changesMinigames } from '../minigames/settings/changes-minigames';
import { minigameSettingsOf } from '../minigames/settings';
import { sellerTermsOfSeed } from '../sellers';
import { universalKeysOfSeed } from '../universal-keys';
import { startOfGame } from '../start-of-game';
import { tellersOfSeed } from '../tellers';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const isSet = ([, twist]: [string, unknown]): boolean => twist !== undefined;

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const minigames = minigameSettingsOf(values);
  const sellers = sellerTermsOfSeed(seed, values);
  const twists: { [K in keyof Required<SeedTwists>]: SeedTwists[K] | undefined } = {
    fluteDigSpot: fluteDigSpotOfSeed(seed, values),
    minigames: changesMinigames(minigames) ? minigames : undefined,
    fourSwordPalace: fourSwordPalaceOf(values) || undefined,
    groveGames: groveGamesOfSeed(seed, values),
    hideMedallionSigns: hidesMedallionSigns(values) || undefined,
    openStart: startOfGame(values).openStart || undefined,
    bushes: bushesOfSeed(seed, values),
    universalKeys: universalKeysOfSeed(seed, values),
    sellers: Object.keys(sellers).length > 0 ? sellers : undefined,
    tellers: tellersOfSeed(seed, values),
  };
  return Object.fromEntries(Object.entries(twists).filter(isSet));
};
>>>>>>> origin/master

export { seedTwistsOf };
