/* @layer shared-game @kind constants */
import type { RegionId } from '@rotp/game-data';

const REVIVAL_REGIONS: ReadonlySet<RegionId> = new Set<RegionId>([
  'region-197', 'region-198', 'region-199', 'region-200', 'region-201', 'region-202',
  'region-228', 'region-229', 'region-230', 'region-231', 'region-232', 'region-233',
  'region-234', 'region-235', 'region-236', 'region-237', 'region-238', 'region-239',
]);

export { REVIVAL_REGIONS };
