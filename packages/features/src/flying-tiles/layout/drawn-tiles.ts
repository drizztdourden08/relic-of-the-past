/* @layer shared-features @kind logic */
import type { FlyingTilesSweep } from '../flying-tiles.type';
import { inSweepOrder } from './in-sweep-order';
import { DRAW_STEPS, INSIDE_LOOK, TILE_SIDE } from './layout.constants';
import type { Drawing, DrawnTile, SmallTile } from './layout.type';

const halfOf = (before: boolean, after: boolean, position: number): number => {
  if (!before) return 0;
  return after ? position % TILE_SIDE : 1;
};

const lookOf = ({ x, y }: SmallTile, { has }: Drawing): number => {
  const [left, right, above, below] = [has(x - 1, y), has(x + 1, y), has(x, y - 1), has(x, y + 1)];
  if (left && right && above && below) return INSIDE_LOOK;
  return halfOf(left, right, x) * TILE_SIDE + halfOf(above, below, y);
};

const drawnTiles = (drawing: Drawing, sweep: FlyingTilesSweep): DrawnTile[] =>
  inSweepOrder(drawing.tiles, drawing, sweep).map((tile, index, all) => ({
    ...tile,
    step: Math.floor((index * DRAW_STEPS) / all.length) + 1,
    look: lookOf(tile, drawing),
  }));

export { drawnTiles };
