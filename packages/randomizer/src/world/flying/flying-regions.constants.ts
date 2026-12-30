/* @layer shared-game @kind constants */
import type { RegionId } from '@rotp/game-data';

const FLYING_REGION = { lightWorld: 'region-002', bird: 'region-246' } as const satisfies Record<string, RegionId>;

const LANDING_REGIONS: readonly RegionId[] = [
  'region-049', 'region-036', 'region-041', 'region-037', 'region-034', 'region-048', 'region-037', 'region-040',
];

const OUTDOOR_REGIONS: readonly RegionId[] = [
  'region-034', 'region-035', 'region-036', 'region-037', 'region-039', 'region-040', 'region-041', 'region-042', 'region-043',
  'region-044', 'region-045', 'region-046', 'region-047', 'region-048', 'region-049', 'region-050', 'region-051', 'region-052',
  'region-053', 'region-054', 'region-055', 'region-056',
];

export { FLYING_REGION, LANDING_REGIONS, OUTDOOR_REGIONS };
