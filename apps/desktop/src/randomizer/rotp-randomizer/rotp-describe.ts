/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Placement } from '@rotp/randomizer';
import type { PlacementSummary } from '@drizztdourden08/brock-randomizer';
import { raceSeed } from '@rotp/run-record';
import { textOf } from '@app/shell/text-bridge';

const drawRows = ({ spheres, stats }: Placement): PlacementSummary['rows'] => [
  { label: textOf(msg('views-randomizer:describe.spheres')), value: String(spheres.length) },
  { label: textOf(msg('views-randomizer:describe.attempts')), value: String(stats.attempts) },
];

const describePlacement = (placement: Placement): PlacementSummary => {
  const isRace = raceSeed.is(placement.seed);
  return {
    seed: isRace ? '' : placement.seed,
    rows: [
      { label: textOf(msg('views-randomizer:describe.locations')), value: String(Object.keys(placement.locations).length) },
      ...(isRace ? [] : drawRows(placement)),
    ],
  };
};

export { describePlacement };
