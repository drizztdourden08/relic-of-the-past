/* @layer shared-game @kind logic */
import { diggingGameOfSeed } from '../digging-game';
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { hidesMedallionSigns } from '../medallions';
import { sellerTermsOfSeed } from '../sellers';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const fluteDigSpot = fluteDigSpotOfSeed(seed, values);
  const diggingGame = diggingGameOfSeed(seed, values);
  const sellers = sellerTermsOfSeed(seed, values);
  return {
    ...(fluteDigSpot === undefined ? {} : { fluteDigSpot }),
    ...(diggingGame === undefined ? {} : { diggingGame }),
    ...(fourSwordPalaceOf(values) ? { fourSwordPalace: true } : {}),
    ...(hidesMedallionSigns(values) ? { hideMedallionSigns: true } : {}),
    ...(Object.keys(sellers).length > 0 ? { sellers } : {}),
  };
};

export { seedTwistsOf };
