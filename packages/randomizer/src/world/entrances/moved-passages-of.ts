/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import type { RegionGraphRow } from '../region.type';
import { REGION_GRAPH } from '../rules/tables/region-graph.constants';
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import type { EntranceId, SeedEntrances } from './entrances.type';

const rowOf = (exit: string): RegionGraphRow => {
  const row = REGION_GRAPH.find((each) => each.exit === exit);
  if (row === undefined) throw new Error(`no passage is called ${exit}`);
  return row;
};

const doorOf = (id: EntranceId) => {
  const door = ENTRANCE_DOORS.find((each) => each.id === id);
  if (door === undefined) throw new Error(`no entrance is called ${id}`);
  return door;
};

const movedPassagesOf = (entrances: SeedEntrances | undefined): ReadonlyMap<string, RegionId> =>
  new Map((entrances ?? []).flatMap(({ door, leadsTo, isUnknown }) => {
    const [from, place] = [doorOf(door), doorOf(leadsTo)];
    const wayIn = [from.way, isUnknown === true ? rowOf(from.way).from : rowOf(place.way).to] as const;
    if (from.kind !== 'dungeon' || place.kind !== 'dungeon') return [wayIn];
    return [wayIn, [place.back, isUnknown === true ? rowOf(place.back).from : rowOf(from.back).to] as const];
  }));

export { movedPassagesOf };
