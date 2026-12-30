/* @layer bridge-wasm @kind logic */
import { locationKeyOfCheck } from '../../world/location-record';
import { offChecksOf } from '../off-checks';
import { virtualChecksOf } from './virtual-checks-of';
import type { CheckRecord } from '@rotp/game-data';
import type { Placement } from '../../world/fill/placement.type';

const placementCheckRecords = (checkRecords: readonly CheckRecord[], placement: Placement): CheckRecord[] => {
  const off = offChecksOf(placement);
  const real = checkRecords.filter(({ id }) => {
    const location = locationKeyOfCheck(id);
    return placement.locations[location] !== undefined && !off.has(location);
  });
  return [...real, ...virtualChecksOf(placement)];
};

export { placementCheckRecords };
