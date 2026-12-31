/* @layer renderer-lib @kind logic */
import type { CheckId, ItemId } from '@rotp/game-data';
import { BIG_KEY_DOORS, DARK_ROOMS_NEED_LIGHT, SMALL_KEY_DOORS } from '@rotp/randomizer';
import type { LocationKey, Placement } from '@rotp/randomizer';
import { placementAsKnown } from '@app/game/moved-entrances';
import type { TrackerFeedNow } from './use-tracker-data.type';

const trackerRequestOf = (placement: Placement, feed: TrackerFeedNow, assumed: readonly string[]) => ({
  placement: placementAsKnown(placement),
  completedChecks: feed.completed as ReadonlySet<CheckId>,
  firedLocationKeys: feed.checked as ReadonlySet<LocationKey>,
  heldItemIds: new Set(feed.held as readonly ItemId[]),
  darkRoomsNeedLight: assumed.includes(DARK_ROOMS_NEED_LIGHT),
  bigKeyDoors: assumed.includes(BIG_KEY_DOORS),
  smallKeyDoors: assumed.includes(SMALL_KEY_DOORS),
});

export { trackerRequestOf };
