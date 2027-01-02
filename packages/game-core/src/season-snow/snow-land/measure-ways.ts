/* @layer bridge-wasm @kind logic */
import { ROAD } from './snow-depth.constants';
import { EDGE, LOOSE_KINDS, NEIGHBOURS, ROAD_SOILS, SORT, WALL } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { riseAt } from './rise-at';
import { soilOf } from './soil-of';
import { valueAt } from './value-at';
import { wayTo } from './way-to';

const isEdge = ({ width, height, sorts, scene }: SnowDraft, cell: number): boolean => {
  const sort = sorts[cell], x = cell % width, y = Math.floor(cell / width);
  if (sort !== SORT.raised && sort !== SORT.leaves) return true;
  return NEIGHBOURS.some(([across, down]) => {
    const near = cell + down * width + across;
    if (x + across < 0 || x + across >= width || y + down < 0 || y + down >= height) return false;
    return sorts[near] !== sort || Math.abs(riseAt(scene, near) - riseAt(scene, cell)) > EDGE.step;
  });
};

const isWall = ({ sorts, scene }: SnowDraft, cell: number): boolean => {
  const rise = riseAt(scene, cell);
  return rise > WALL.rise || (sorts[cell] === SORT.none && rise < WALL.fall);
};

const isWorked = ({ kinds, sorts }: SnowDraft, cell: number): boolean => {
  const kind = valueAt(kinds, cell);
  return sorts[cell] === SORT.ground && !LOOSE_KINDS.has(kind) && ROAD_SOILS.has(soilOf(kind));
};

const isRoad = (draft: SnowDraft, cell: number): boolean => {
  const { cover, kinds, sorts, width } = draft;
  if (cover !== 'snow' || sorts[cell] !== SORT.ground) return false;
  if (!LOOSE_KINDS.has(valueAt(kinds, cell))) return isWorked(draft, cell);
  return NEIGHBOURS.filter(([across, down]) => isWorked(draft, cell + (down * width + across) * ROAD.pebble)).length >= ROAD.pebbleSides;
};

const measureWays = (draft: SnowDraft): void => {
  draft.edges = wayTo(draft, EDGE.far, (cell) => isEdge(draft, cell));
  draft.roads = wayTo(draft, ROAD.far, (cell) => !isRoad(draft, cell));
  draft.walls = wayTo(draft, WALL.far, (cell) => isWall(draft, cell));
};

export { measureWays };
