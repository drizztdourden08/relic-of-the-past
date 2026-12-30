/* @layer renderer-lib @kind logic */
import type { Placement } from '@rotp/randomizer';
import { placementHash } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import { SEED_SCHEMA } from './race-setup.constants';
import { rollPlacement } from '@app/randomizer/roll/roll-placement';

const placementOfRace = ({ items, hiddenSeed, options, placement: wanted }: RaceSetup): Placement | null => {
  if (items === 'original') return null;
  if (items === 'archipelago') throw new Error('the items come from the room');
  if (hiddenSeed === null || options === null) throw new Error('the race names no seed');
  const placement = rollPlacement({ mode: 'local', seed: hiddenSeed, options: { schema: SEED_SCHEMA, values: { ...options } } });
  if (placementHash(placement) !== wanted) throw new Error('the seed gives other items here');
  return placement;
};

export { placementOfRace };
