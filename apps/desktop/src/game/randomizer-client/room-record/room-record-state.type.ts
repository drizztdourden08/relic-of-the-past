/* @layer bridge-wasm @kind types */
import type { LocationKey, Placement } from '@rotp/randomizer';

interface RoomRecordState {
  placement: Placement | null;
  checked: Set<LocationKey>;
}

export type { RoomRecordState };
