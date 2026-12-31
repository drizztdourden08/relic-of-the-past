/* @layer shared-game @kind logic */
import { seedTwistsOf } from '../../seed-twists';
import { telepathicHintsOfSeed } from '../../telepathic-hints';
import { placementStatsOf } from '../placement-stats';
import { shownSpheresOf } from '../shown-spheres-of';
import { startItemsOf } from '../start-items-of';
import { verifiedLocationsOf } from '../verified-locations-of';
import { checkAsPlayed } from './check-as-played';
import type { Placement } from '../placement.type';
import type { FinishedAttempt } from './rotp-world-game.type';

const finishPlacement = ({ build, sweep, prep, request, attempts }: FinishedAttempt): Placement => {
  const { fillWorld, shopPrices, shufflePrizes, deliverable } = build;
  const { seed, snapshot } = request;
  const locations = verifiedLocationsOf(fillWorld, sweep);
  const telepathicHints = telepathicHintsOfSeed({ seed, snapshot, fillWorld, locations });
  return checkAsPlayed({
    seed,
    medallions: fillWorld.world.options.medallions,
    locations,
    ...startItemsOf(fillWorld),
    shopPrices,
    pondDemands: prep.pondDemands,
    ...seedTwistsOf(seed, snapshot.values),
    ...(telepathicHints === undefined ? {} : { telepathicHints }),
    spheres: shownSpheresOf(sweep.spheres),
    stats: placementStatsOf({
      fillWorld, attempts, shufflePrizes, deliverable, sphereCount: sweep.spheres.length,
    }),
  });
};

export { finishPlacement };
