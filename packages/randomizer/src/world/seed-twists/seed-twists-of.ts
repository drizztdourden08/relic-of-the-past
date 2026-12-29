/* @layer shared-game @kind logic */
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { bushesOfSeed } from '../bushes';
import { groveGamesOfSeed } from '../grove';
import { hidesMedallionSigns } from '../medallions';
import { changesMinigames } from '../minigames/settings/changes-minigames';
import { minigameSettingsOf } from '../minigames/settings';
import { sellerTermsOfSeed } from '../sellers';
import { tricksOf } from '../tricks';
import { universalKeysOfSeed } from '../universal-keys';
import { startOfGame } from '../start-of-game';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const fluteDigSpot = fluteDigSpotOfSeed(seed, values);
  const groveGames = groveGamesOfSeed(seed, values);
  const minigames = minigameSettingsOf(values);
  const sellers = sellerTermsOfSeed(seed, values);
  const tricks = tricksOf(values);
  const bushes = bushesOfSeed(seed, values);
  const universalKeys = universalKeysOfSeed(seed, values);
  return {
    ...(fluteDigSpot === undefined ? {} : { fluteDigSpot }),
    ...(changesMinigames(minigames) ? { minigames } : {}),
    ...(fourSwordPalaceOf(values) ? { fourSwordPalace: true } : {}),
    ...(groveGames === undefined ? {} : { groveGames }),
    ...(hidesMedallionSigns(values) ? { hideMedallionSigns: true } : {}),
    ...(startOfGame(values).openStart ? { openStart: true } : {}),
    ...(bushes === undefined ? {} : { bushes }),
    ...(universalKeys === undefined ? {} : { universalKeys }),
    ...(Object.keys(sellers).length > 0 ? { sellers } : {}),
    ...(tricks === undefined ? {} : { tricks }),
  };
};

export { seedTwistsOf };
