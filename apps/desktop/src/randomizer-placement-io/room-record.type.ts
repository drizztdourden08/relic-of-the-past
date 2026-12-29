/* @layer renderer-lib @kind types */
import type { LocationKey, Placement } from '@rotp/randomizer';

interface RoomRecord {
  readonly placement: Placement;
  readonly checked: readonly LocationKey[];
}

export type { RoomRecord };
