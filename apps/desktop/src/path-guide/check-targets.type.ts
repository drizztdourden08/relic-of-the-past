/* @layer renderer-lib @kind types */
import type { AtlasCheckRecord } from '@rotp/game-data/world-atlas';
import type { Possessions } from '@rotp/navigation';
import type { CheckSpot } from '@rotp/randomizer';

interface CheckAim {
  record: AtlasCheckRecord;
  spot: CheckSpot | undefined;
  here: string;
  has: Possessions;
}

export type { CheckAim };
