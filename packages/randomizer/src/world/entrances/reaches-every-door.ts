/* @layer shared-game @kind logic */
import { REGION_GRAPH } from '../rules/tables/region-graph.constants';
import { DOOR_EXITS, TOWER_DOOR } from './entrance-story.constants';
import { movedPassagesOf } from './moved-passages-of';
import { regionsInReach } from './regions-in-reach';
import type { SeedEntrances } from './entrances.type';

const reachesEveryDoor = (entrances: SeedEntrances): boolean => {
  const moved = movedPassagesOf(entrances);
  const reached = regionsInReach(moved);
  const behindTheTower = moved.get(TOWER_DOOR) ?? REGION_GRAPH.find(({ exit }) => exit === TOWER_DOOR)?.to;
  const mouths = REGION_GRAPH.filter(({ from, exit }) => from === behindTheTower && DOOR_EXITS.has(exit));
  return REGION_GRAPH.every(({ from, exit }) =>
    !DOOR_EXITS.has(exit) || reached.has(from) || (from === behindTheTower && mouths.length === 1));
};

export { reachesEveryDoor };
