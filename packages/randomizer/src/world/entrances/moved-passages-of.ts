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
    if (isUnknown === true) return [[from.way, rowOf(from.way).from], [place.back, rowOf(place.back).from]] as const;
    return [[from.way, rowOf(place.way).to], [place.back, rowOf(from.back).to]] as const;
  }));

export { movedPassagesOf };
