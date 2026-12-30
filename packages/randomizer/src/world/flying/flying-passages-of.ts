/* @layer shared-game @kind logic */
import { FLYING_REGION_GRAPH } from './flying-region-graph.constants';
import type { RegionId } from '@rotp/game-data';
import type { RegionGraphRow } from '../region.type';
import type { WorldOptions } from '../world.type';

const flyingPassagesOf = ({ flying }: WorldOptions, source: RegionId): readonly RegionGraphRow[] =>
  (flying === undefined ? [] : FLYING_REGION_GRAPH.filter((row) => row.from === source));

export { flyingPassagesOf };
