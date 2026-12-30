/* @layer renderer-lib @kind types */
import type { TrackerTells } from '@rotp/randomizer';

interface TrackerTelling {
  allowed: TrackerTells;
  tells: TrackerTells;
}

export type { TrackerTelling };
