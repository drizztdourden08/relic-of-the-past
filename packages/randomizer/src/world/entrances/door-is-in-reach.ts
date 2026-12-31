/* @layer shared-game @kind logic */
import { REGION_GRAPH } from '../rules/tables/region-graph.constants';
import type { CollectionState } from '../collection-state.type';
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import type { EntranceId } from './entrances.type';

const doorIsInReach = (state: CollectionState, id: EntranceId): boolean => {
  const way = ENTRANCE_DOORS.find((door) => door.id === id)?.way;
  const row = REGION_GRAPH.find(({ exit }) => exit === way);
  if (row === undefined) return false;
  const rule = state.world.getRule(row.exit);
  return state.canReachRegion(row.from) && (rule === undefined || rule(state));
};

export { doorIsInReach };
