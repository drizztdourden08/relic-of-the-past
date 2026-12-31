/* @layer shared-game @kind logic */
import { entrancesOfSeed } from '../../entrances';
import { arenasOfSeed } from '../../boss-arenas';
import { bushesOfSeed } from '../../bushes';
import { medallionsOfSeed } from '../../medallions';
import { minigameSettingsOf } from '../../minigames/settings';
import { minigameWorldOf } from '../../minigames/world-part';
import { sellerTermsOfSeed } from '../../sellers';
import { goalOfSeed, goalPiecesOfSeed } from '../../goal';
import { flyingOfSeed } from '../../flying';
import { gbaOfSeed } from '../../gba';
import { elsewhereOfSeed } from '../../elsewhere';
import { enemyNumbersOfSeed } from '../../enemy-numbers';
import { oneHitOfSeed } from '../../one-hit';
import { trapsOfSeed } from '../../traps';
import { universalKeysOfSeed } from '../../universal-keys';
import { startPickersOf } from './start-pickers-of';
import { startGearOfSeed } from '../../start-gear';
import { EMPTY_DELIVERABLE } from '../fill.constants';
import { fillFlagsOf } from './fill-flags-of';
import { keptLocationsOf } from './kept-locations-of';
import type { RandomizerOptionsSnapshot } from '../../options.type';
import type { FillWorldOptions } from '../fill-world.type';
import type { DeliverableSets, FillPickers } from '../fill.type';

const fillOptionsFromSnapshot = (
  snapshot: RandomizerOptionsSnapshot, deliverable: DeliverableSets, pickers: FillPickers = {}, seed = '',
): FillWorldOptions => {
  const flags = fillFlagsOf(snapshot, seed);
  return {
    ...flags,
    keptLocations: keptLocationsOf(seed, snapshot.values),
    deliverableNpcLocations: deliverable.npc ?? EMPTY_DELIVERABLE,
    deliverableWorldLocations: deliverable.world ?? EMPTY_DELIVERABLE,
    deliverableCapacityLocations: deliverable.capacity ?? EMPTY_DELIVERABLE,
    minigames: minigameWorldOf(seed, minigameSettingsOf(snapshot.values)),
    medallions: medallionsOfSeed(seed, snapshot.values),
    bushes: bushesOfSeed(seed, snapshot.values),
    entrances: entrancesOfSeed(seed, snapshot.values),
    startGear: startGearOfSeed(seed, snapshot.values, flags),
    sellers: sellerTermsOfSeed(seed, snapshot.values),
    universalKeys: universalKeysOfSeed(seed, snapshot.values),
    enemyNumbers: enemyNumbersOfSeed(seed, snapshot.values),
    elsewhere: elsewhereOfSeed(seed, snapshot.values),
    goal: goalOfSeed(seed, snapshot.values),
    goalPieces: goalPiecesOfSeed(seed, snapshot.values),
    flying: flyingOfSeed(seed, snapshot.values),
    gba: gbaOfSeed(seed, snapshot.values),
    oneHit: oneHitOfSeed(seed, snapshot.values),
    traps: trapsOfSeed(seed, snapshot.values),
    bossArenas: arenasOfSeed(seed, snapshot.values),
    ...startPickersOf(snapshot.values, pickers),
  };
};

export { fillOptionsFromSnapshot };
