/* @layer shared-types @kind types */
import type { OptimizeProgress } from '@rotp/msu';
import type { LanSighting } from '@drizztdourden08/brock-randomizer/archipelago';
import type { StreamViewsEventContract } from './stream-views-contract.type';

interface EventContract extends StreamViewsEventContract {
  'msu:optimize:progress': (progress: OptimizeProgress) => void;
  'assets:marked': () => void;
  'lan:sighting': (sighting: LanSighting) => void;
  'documents:failed': () => void;
  'bxel:saved': (folder: string, fileName: string) => void;
}

export type { EventContract };
