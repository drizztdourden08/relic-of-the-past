/* @layer renderer-lib @kind types */
import type { ItemKey, LocationKey, Placement } from '@rotp/randomizer';

interface RoomRecord {
  readonly placement: Placement;
  readonly checked: readonly LocationKey[];
  readonly gifts: readonly ItemKey[];
}

export type { RoomRecord };
