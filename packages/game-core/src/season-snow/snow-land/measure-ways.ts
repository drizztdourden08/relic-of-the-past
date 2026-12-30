/* @layer bridge-wasm @kind logic */
import { EDGE, NEIGHBOURS, SORT, WALL } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { riseAt } from './surface-at';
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

const measureWays = (draft: SnowDraft): void => {
  draft.edges = wayTo(draft, EDGE.far, (cell) => isEdge(draft, cell));
  draft.walls = wayTo(draft, WALL.far, (cell) => isWall(draft, cell));
};

export { measureWays };
