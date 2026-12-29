/* @layer shared-game @kind logic */
import { columnRowOf } from '../column-row-of';
import { LANE_FENCE } from '../maze-place.constants';
import { FENCE } from '../maze-tiles.constants';
import { tileAt } from '../tile-at';
import { DOWN, LEFT } from './tile-steps.constants';

const laneFoot = tileAt(LANE_FENCE.column, LANE_FENCE.to);

const fencePiece = (walls: ReadonlySet<number>, tile: number): number => {
  const { column, row } = columnRowOf(tile);
  const hasRail = row % 2 === 1 && walls.has(tile + LEFT);
  const goesDown = column % 2 === 1 && (walls.has(tile + DOWN) || tile === laneFoot);
  if (hasRail) return goesDown ? FENCE.both : FENCE.rail;
  return goesDown ? FENCE.down : FENCE.post;
};

export { fencePiece };
