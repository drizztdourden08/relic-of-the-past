/* @layer bridge-wasm @kind types */
import type { CheckId, CheckRecord, CheckStatus, ItemId } from '@rotp/game-data';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';

interface TrackerReading {
  statuses: Map<CheckId, CheckStatus>;
  reachableScreens: Set<string>;
}

interface TrackerReadingRequest {
  placement: Placement;
  completedChecks: ReadonlySet<CheckId>;
  checks: readonly CheckRecord[];
  firedLocationKeys?: ReadonlySet<LocationKey>;
  darkRoomsNeedLight?: boolean;
  heldItemIds?: ReadonlySet<ItemId>;
  hearts?: number | undefined;
  bottles?: number | undefined;
  gifts?: readonly ItemKey[] | undefined;
  bigKeyDoors?: boolean;
  smallKeyDoors?: boolean;
}

type HoldingsRequest = Omit<TrackerReadingRequest, 'checks'>;

interface StatusInputs {
  checks: readonly CheckRecord[];
  completedChecks: ReadonlySet<CheckId>;
  completedLocations: ReadonlySet<LocationKey>;
}

export type { HoldingsRequest, StatusInputs, TrackerReading, TrackerReadingRequest };
