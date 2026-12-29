/* @layer shared-game @kind logic */
import { bushesOfSeed } from '../bushes';
import { hidesMedallionSigns } from '../medallions';
import { sellerTermsOfSeed } from '../sellers';
import { startOfGame } from '../start-of-game';
import { tricksOf } from '../tricks';
import { universalKeysOfSeed } from '../universal-keys';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const worldTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const sellers = sellerTermsOfSeed(seed, values);
  const tricks = tricksOf(values);
  const bushes = bushesOfSeed(seed, values);
  const universalKeys = universalKeysOfSeed(seed, values);
  return {
    ...(hidesMedallionSigns(values) ? { hideMedallionSigns: true } : {}),
    ...(startOfGame(values).openStart ? { openStart: true } : {}),
    ...(bushes === undefined ? {} : { bushes }),
    ...(universalKeys === undefined ? {} : { universalKeys }),
    ...(Object.keys(sellers).length > 0 ? { sellers } : {}),
    ...(tricks === undefined ? {} : { tricks }),
  };
};

export { worldTwistsOf };
