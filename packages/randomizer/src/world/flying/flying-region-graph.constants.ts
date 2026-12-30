/* @layer shared-game @kind constants */
import { FLYING_REGION, LANDING_REGIONS, OUTDOOR_REGIONS } from './flying-regions.constants';
import { flyingExit } from './flying-exit';
import type { RegionGraphRow } from '../region.type';

const FLYING_REGION_GRAPH: readonly RegionGraphRow[] = [
  { from: FLYING_REGION.lightWorld, to: FLYING_REGION.bird, exit: flyingExit.cross },
  ...OUTDOOR_REGIONS.map((from): RegionGraphRow => ({ from, to: FLYING_REGION.bird, exit: flyingExit.call(from) })),
  ...LANDING_REGIONS.map((to, at): RegionGraphRow => ({ from: FLYING_REGION.bird, to, exit: flyingExit.land(at + 1) })),
];

export { FLYING_REGION_GRAPH };
