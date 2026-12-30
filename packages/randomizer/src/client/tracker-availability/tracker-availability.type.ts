/* @layer bridge-wasm @kind types */
import type { CheckId, CheckRecord, CheckStatus, ItemId } from '@rotp/game-data';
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
  hearts?: number;
  bigKeyDoors?: boolean;
  smallKeyDoors?: boolean;
}

interface StatusInputs {
  checks: readonly CheckRecord[];
  completedChecks: ReadonlySet<CheckId>;
  completedLocations: ReadonlySet<LocationKey>;
}

export type { StatusInputs, TrackerReading, TrackerReadingRequest };
