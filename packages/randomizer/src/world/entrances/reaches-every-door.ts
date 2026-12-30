/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { REGION } from '../region-ids.constants';
import { REGION_GRAPH } from '../rules/tables/region-graph.constants';
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import { movedPassagesOf } from './moved-passages-of';
import type { SeedEntrances } from './entrances.type';

const DOOR_EXITS = new Set(ENTRANCE_DOORS.flatMap(({ way, back }) => [way, back]));

const reachesEveryDoor = (entrances: SeedEntrances): boolean => {
  const moved = movedPassagesOf(entrances);
  const ends = new Map<RegionId, RegionId[]>();
  for (const { from, to, exit } of REGION_GRAPH) ends.set(from, [...ends.get(from) ?? [], moved.get(exit) ?? to]);
  const reached = new Set<RegionId>([REGION.start]);
  for (const region of reached) for (const end of ends.get(region) ?? []) reached.add(end);
  return REGION_GRAPH.every(({ from, exit }) => !DOOR_EXITS.has(exit) || reached.has(from));
};

export { reachesEveryDoor };
