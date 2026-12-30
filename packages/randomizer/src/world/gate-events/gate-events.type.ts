/* @layer shared-game @kind types */
import type { CheckId, RegionId } from '@rotp/game-data';

interface GateEvent {
  event: CheckId;
  place: CheckId;
  region: RegionId;
}

export type { GateEvent };
