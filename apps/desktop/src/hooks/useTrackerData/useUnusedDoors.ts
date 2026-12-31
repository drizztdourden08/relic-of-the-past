/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { BIG_KEY_DOORS, DARK_ROOMS_NEED_LIGHT, SMALL_KEY_DOORS, unusedDoorsInReach } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';
import type { CheckId, ItemId } from '@rotp/game-data';
import { placementAsKnown } from '@app/game/moved-entrances';
import type { UnusedDoorsInputs } from './use-tracker-data.type';

const useUnusedDoors = ({ placement, feed, assumed, gathersPlaces, hidesPlaces }: UnusedDoorsInputs): number => useMemo(() => {
  if (!gathersPlaces || hidesPlaces || placement?.entrances === undefined || !feed) return 0;
  return unusedDoorsInReach({
    placement: placementAsKnown(placement),
    completedChecks: feed.completed as ReadonlySet<CheckId>,
    firedLocationKeys: feed.checked as ReadonlySet<LocationKey>,
    heldItemIds: new Set(feed.held as readonly ItemId[]),
    darkRoomsNeedLight: assumed.includes(DARK_ROOMS_NEED_LIGHT),
    bigKeyDoors: assumed.includes(BIG_KEY_DOORS),
    smallKeyDoors: assumed.includes(SMALL_KEY_DOORS),
  }).length;
}, [placement, feed, assumed, gathersPlaces, hidesPlaces]);

export { useUnusedDoors };
