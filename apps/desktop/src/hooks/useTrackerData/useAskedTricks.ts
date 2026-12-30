/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { BIG_KEY_DOORS, DARK_ROOMS_NEED_LIGHT, SMALL_KEY_DOORS, trickNamesLine, tricksAsked } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';
import type { CheckId, ItemId } from '@rotp/game-data';
import { placementAsKnown } from '@app/game/moved-entrances';
import { readTextIn } from '@app/shell/text-bridge';
import { NO_TRICKS } from './use-tracker-data.constants';
import type { AskedTricksInputs } from './use-tracker-data.type';

const useAskedTricks = (inputs: AskedTricksInputs): ReadonlyMap<string, string> => {
  const { placement, feed, checks, assumed } = inputs;
  const text = useText();
  return useMemo(() => {
    if (placement?.tricks === undefined || !feed) return NO_TRICKS;
    const asked = tricksAsked({
      placement: placementAsKnown(placement),
      checks,
      completedChecks: feed.completed as ReadonlySet<CheckId>,
      firedLocationKeys: feed.checked as ReadonlySet<LocationKey>,
      heldItemIds: new Set(feed.held as readonly ItemId[]),
      darkRoomsNeedLight: assumed.includes(DARK_ROOMS_NEED_LIGHT),
      bigKeyDoors: assumed.includes(BIG_KEY_DOORS),
      smallKeyDoors: assumed.includes(SMALL_KEY_DOORS),
    });
    return new Map([...asked].map(([id, tricks]) => [id, readTextIn(text, () => trickNamesLine(tricks))]));
  }, [placement, feed, checks, assumed, text]);
};

export { useAskedTricks };
