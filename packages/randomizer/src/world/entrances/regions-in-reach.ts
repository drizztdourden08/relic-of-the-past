/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { REGION } from '../region-ids.constants';
import { REGION_GRAPH } from '../rules/tables/region-graph.constants';
import { NOBODY_PASSES, TOWER_DOOR } from './entrance-story.constants';

const regionsInReach = (moved: ReadonlyMap<string, RegionId>): ReadonlySet<RegionId> => {
  const ends = new Map<RegionId, RegionId[]>();
  for (const { from, to, exit } of REGION_GRAPH) {
    if (exit !== TOWER_DOOR && !NOBODY_PASSES.has(exit)) ends.set(from, [...ends.get(from) ?? [], moved.get(exit) ?? to]);
  }
  const reached = new Set<RegionId>([REGION.start]);
  for (const region of reached) for (const end of ends.get(region) ?? []) reached.add(end);
  return reached;
};

export { regionsInReach };
