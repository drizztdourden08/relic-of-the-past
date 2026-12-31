/* @layer bridge-wasm @kind types */
import type { ItemKey, LocationKey, Placement } from '@rotp/randomizer';

interface RoomRecordState {
  placement: Placement | null;
  checked: Set<LocationKey>;
  gifts: readonly ItemKey[];
}

export type { RoomRecordState };
