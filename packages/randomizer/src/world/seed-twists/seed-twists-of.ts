/* @layer shared-game @kind logic */
import { dungeonKeysOf } from '../dungeon-keys';
import { fluteDigSpotOfSeed } from '../flute-dig-spot';
import { entrancesOfSeed } from '../entrances';
import { fourSwordPalaceOf } from '../four-sword-palace';
import { arenasOfSeed } from '../boss-arenas';
import { bushesOfSeed } from '../bushes';
import { potsOfSeed } from '../pots';
import { dropsOfSeed } from '../drops';
import { enemyNumbersOfSeed } from '../enemy-numbers';
import { enemiesOfSeed } from '../enemy-shuffle';
import { thievesOfSeed } from '../thieves';
import { flyingOfSeed } from '../flying';
import { gbaOfSeed } from '../gba';
import { groveGamesOfSeed } from '../grove';
import { hidesMedallionSigns } from '../medallions';
import { changesMinigames } from '../minigames/settings/changes-minigames';
import { minigameSettingsOf } from '../minigames/settings';
import { sellerTermsOfSeed } from '../sellers';
import { universalKeysOfSeed } from '../universal-keys';
import { goalOfSeed } from '../goal';
import { oneHitOfSeed } from '../one-hit';
import { trackerTellsOfSeed } from '../tracker-tells';
import { trapsOfSeed } from '../traps';
import { startOfGame } from '../start-of-game';
import { tellersOfSeed } from '../tellers';
import { tricksOf } from '../tricks';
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
    bossArenas: arenasOfSeed(seed, values),
    bushes: bushesOfSeed(seed, values),
    entrances: entrancesOfSeed(seed, values),
    pots: potsOfSeed(seed, values),
    universalKeys: universalKeysOfSeed(seed, values),
    bigSkeleton: dungeonKeysOf(values).bigSkeleton || undefined,
    goal: goalOfSeed(seed, values),
    flying: flyingOfSeed(seed, values),
    sellers: Object.keys(sellers).length > 0 ? sellers : undefined,
    tellers: tellersOfSeed(seed, values),
    tricks: tricksOf(values),
    enemyNumbers: enemyNumbersOfSeed(seed, values),
    enemies: enemiesOfSeed(seed, values),
    drops: dropsOfSeed(seed, values),
    thieves: thievesOfSeed(seed, values),
    oneHit: oneHitOfSeed(seed, values),
    traps: trapsOfSeed(seed, values),
    trackerTells: trackerTellsOfSeed(values),
    gba: gbaOfSeed(seed, values),
  };
  return Object.fromEntries(Object.entries(twists).filter(isSet));
};

export { seedTwistsOf };
