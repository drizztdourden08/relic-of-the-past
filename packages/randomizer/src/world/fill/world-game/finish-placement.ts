/* @layer shared-game @kind logic */
import { fluteDigSpotOfSeed } from '../../flute-dig-spot';
import { telepathicHintsOfSeed } from '../../telepathic-hints';
import { placementStatsOf } from '../placement-stats';
import { verifiedLocationsOf } from '../verified-locations-of';
import type { Placement } from '../placement.type';
import type { FinishedAttempt } from './rotp-world-game.type';

const finishPlacement = ({ build, sweep, prep, request, attempts }: FinishedAttempt): Placement => {
  const { fillWorld, shopPrices, shufflePrizes, deliverable } = build;
  const { seed, snapshot } = request;
  const locations = verifiedLocationsOf(fillWorld, sweep);
  const fluteDigSpot = fluteDigSpotOfSeed(seed, snapshot.values);
  const telepathicHints = telepathicHintsOfSeed({ seed, snapshot, fillWorld, locations });
  return {
    seed,
    medallions: fillWorld.world.options.medallions,
    locations,
    shopPrices,
    pondDemands: prep.pondDemands,
    ...(fluteDigSpot === undefined ? {} : { fluteDigSpot }),
    ...(telepathicHints === undefined ? {} : { telepathicHints }),
    spheres: sweep.spheres,
    stats: placementStatsOf({
      fillWorld, attempts, shufflePrizes, deliverable, sphereCount: sweep.spheres.length,
    }),
  };
};

export { finishPlacement };
