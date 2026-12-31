/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { unusedDoorsInReach } from '@rotp/randomizer';
import { trackerRequestOf } from './tracker-request-of';
import type { UnusedDoorsInputs } from './use-tracker-data.type';

const useUnusedDoors = ({ placement, feed, assumed, gathersPlaces, hidesPlaces }: UnusedDoorsInputs): number => useMemo(() => {
  if (!gathersPlaces || hidesPlaces || placement?.entrances === undefined || !feed) return 0;
  return unusedDoorsInReach(trackerRequestOf(placement, feed, assumed)).length;
}, [placement, feed, assumed, gathersPlaces, hidesPlaces]);

export { useUnusedDoors };
