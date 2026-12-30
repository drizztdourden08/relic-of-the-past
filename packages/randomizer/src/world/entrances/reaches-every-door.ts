/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { REGION } from '../region-ids.constants';
import { REGION_GRAPH } from '../rules/tables/region-graph.constants';
import { DOOR_EXITS, TOWER_DOOR } from './entrance-story.constants';
import { movedPassagesOf } from './moved-passages-of';
import type { SeedEntrances } from './entrances.type';

const regionsWithoutTheTowerDoor = (moved: ReadonlyMap<string, RegionId>): ReadonlySet<RegionId> => {
  const ends = new Map<RegionId, RegionId[]>();
  for (const { from, to, exit } of REGION_GRAPH) {
    if (exit !== TOWER_DOOR) ends.set(from, [...ends.get(from) ?? [], moved.get(exit) ?? to]);
  }
  const reached = new Set<RegionId>([REGION.start]);
  for (const region of reached) for (const end of ends.get(region) ?? []) reached.add(end);
  return reached;
};

const reachesEveryDoor = (entrances: SeedEntrances): boolean => {
  const moved = movedPassagesOf(entrances);
  const reached = regionsWithoutTheTowerDoor(moved);
  const behindTheTower = moved.get(TOWER_DOOR) ?? REGION_GRAPH.find(({ exit }) => exit === TOWER_DOOR)?.to;
  const mouths = REGION_GRAPH.filter(({ from, exit }) => from === behindTheTower && DOOR_EXITS.has(exit));
  return REGION_GRAPH.every(({ from, exit }) =>
    !DOOR_EXITS.has(exit) || reached.has(from) || (from === behindTheTower && mouths.length === 1));
};

export { reachesEveryDoor };
