/* @layer shared-types @kind types */
import type { OptimizeProgress } from '@rotp/msu';
import type { LanSighting } from '@drizztdourden08/brock-randomizer/archipelago';

interface EventContract {
  'msu:optimize:progress': (progress: OptimizeProgress) => void;
  'assets:marked': () => void;
  'lan:sighting': (sighting: LanSighting) => void;
  'documents:failed': () => void;
  'bxel:saved': (folder: string, fileName: string) => void;
}

export type { EventContract };
