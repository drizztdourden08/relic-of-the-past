/* @layer shared-game @kind logic */
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { hidesMedallionSigns } from '../medallions';
import { changesMinigames } from '../minigames/settings/changes-minigames';
import { minigameSettingsOf } from '../minigames/settings';
import { sellerTermsOfSeed } from '../sellers';
import { tricksOf } from '../tricks';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const fluteDigSpot = fluteDigSpotOfSeed(seed, values);
  const minigames = minigameSettingsOf(values);
  const sellers = sellerTermsOfSeed(seed, values);
  const tricks = tricksOf(values);
  return {
    ...(fluteDigSpot === undefined ? {} : { fluteDigSpot }),
    ...(changesMinigames(minigames) ? { minigames } : {}),
    ...(fourSwordPalaceOf(values) ? { fourSwordPalace: true } : {}),
    ...(hidesMedallionSigns(values) ? { hideMedallionSigns: true } : {}),
    ...(Object.keys(sellers).length > 0 ? { sellers } : {}),
    ...(tricks === undefined ? {} : { tricks }),
  };
};

export { seedTwistsOf };
