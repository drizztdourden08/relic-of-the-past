/* @layer shared-game @kind data */
import type { RegionGraphRow } from '../region.type';

const PALACE_REGION_GRAPH: readonly RegionGraphRow[] = [
  { from: 'region-034', to: 'region-240', exit: 'Palace of the Four Sword' },
  { from: 'region-240', to: 'region-034', exit: 'Palace of the Four Sword Exit' },
  { from: 'region-240', to: 'region-241', exit: 'Palace of the Four Sword Water Wing' },
  { from: 'region-240', to: 'region-242', exit: 'Palace of the Four Sword East Dark Wing' },
  { from: 'region-240', to: 'region-243', exit: 'Palace of the Four Sword West Dark Wing' },
  { from: 'region-240', to: 'region-244', exit: 'Palace of the Four Sword North Wing' },
  { from: 'region-240', to: 'region-245', exit: 'Palace of the Four Sword Barrier' },
];

export { PALACE_REGION_GRAPH };
