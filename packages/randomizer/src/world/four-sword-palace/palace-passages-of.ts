/* @layer shared-game @kind logic */
import { PALACE_REGION_GRAPH } from './palace-region-graph.constants';
import type { RegionId } from '@rotp/game-data';
import type { RegionGraphRow } from '../region.type';
import type { WorldOptions } from '../world.type';

const palacePassagesOf = (options: WorldOptions, source: RegionId): readonly RegionGraphRow[] =>
  (options.fourSwordPalace === true ? PALACE_REGION_GRAPH.filter((row) => row.from === source) : []);

export { palacePassagesOf };
