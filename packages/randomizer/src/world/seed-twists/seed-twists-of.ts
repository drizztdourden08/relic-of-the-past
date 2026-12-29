/* @layer shared-game @kind logic */
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { bushesOfSeed } from '../bushes';
import { dropsOfSeed } from '../drops';
import { enemyNumbersOfSeed } from '../enemy-numbers';
import { groveGamesOfSeed } from '../grove';
import { hidesMedallionSigns } from '../medallions';
import { changesMinigames } from '../minigames/settings/changes-minigames';
import { minigameSettingsOf } from '../minigames/settings';
import { sellerTermsOfSeed } from '../sellers';
import { thievesOfSeed } from '../thieves';
import { universalKeysOfSeed } from '../universal-keys';
import { startOfGame } from '../start-of-game';
import { heldTwists } from './held-twists';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { SeedTwists } from './seed-twists.type';

const whenOn = (isOn: boolean): true | undefined => (isOn ? true : undefined);

const seedTwistsOf = (seed: string, values: RandomizerOptionsSnapshot['values']): SeedTwists => {
  const minigames = minigameSettingsOf(values);
  const sellers = sellerTermsOfSeed(seed, values);
  return heldTwists({
    fluteDigSpot: fluteDigSpotOfSeed(seed, values),
    minigames: changesMinigames(minigames) ? minigames : undefined,
    fourSwordPalace: whenOn(fourSwordPalaceOf(values)),
    groveGames: groveGamesOfSeed(seed, values),
    hideMedallionSigns: whenOn(hidesMedallionSigns(values)),
    openStart: whenOn(startOfGame(values).openStart),
    bushes: bushesOfSeed(seed, values),
    universalKeys: universalKeysOfSeed(seed, values),
    enemyNumbers: enemyNumbersOfSeed(seed, values),
    drops: dropsOfSeed(seed, values),
    thieves: thievesOfSeed(seed, values),
    sellers: Object.keys(sellers).length > 0 ? sellers : undefined,
  });
};

export { seedTwistsOf };
