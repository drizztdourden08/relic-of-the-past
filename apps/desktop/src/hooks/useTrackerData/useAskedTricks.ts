/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { BIG_KEY_DOORS, DARK_ROOMS_NEED_LIGHT, SMALL_KEY_DOORS, tricksAsked } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';
import type { CheckId, ItemId } from '@rotp/game-data';
import { NO_TRICKS } from './use-tracker-data.constants';
import type { AskedTricksInputs } from './use-tracker-data.type';

const useAskedTricks = (inputs: AskedTricksInputs): ReadonlyMap<string, readonly string[]> => {
  const { placement, feed, checks, assumed } = inputs;
  return useMemo(() => {
    if (placement?.tricks === undefined || !feed) return NO_TRICKS;
    return tricksAsked({
      placement,
      checks,
      completedChecks: feed.completed as ReadonlySet<CheckId>,
      firedLocationKeys: feed.checked as ReadonlySet<LocationKey>,
      heldItemIds: new Set(feed.held as readonly ItemId[]),
      darkRoomsNeedLight: assumed.includes(DARK_ROOMS_NEED_LIGHT),
      bigKeyDoors: assumed.includes(BIG_KEY_DOORS),
      smallKeyDoors: assumed.includes(SMALL_KEY_DOORS),
    });
  }, [placement, feed, checks, assumed]);
};

export { useAskedTricks };
