/* @layer shared-game @kind logic */
import { BOTTOM_FENCE, LANE_FENCE, NOOK_FENCE, WAY_OUT, WOOD_FENCE } from '../maze-place.constants';
import { tileAt } from '../tile-at';

const span = (from: number, to: number): number[] => Array.from({ length: to - from + 1 }, (_unused, step) => from + step);

const fixedWalls = (): readonly number[] => [
  ...span(BOTTOM_FENCE.from, BOTTOM_FENCE.to).filter((column) => column !== WAY_OUT[0]).map((column) => tileAt(column, BOTTOM_FENCE.row)),
  ...span(LANE_FENCE.from, LANE_FENCE.to).map((row) => tileAt(LANE_FENCE.column, row)),
  ...span(WOOD_FENCE.from, WOOD_FENCE.to).map((row) => tileAt(WOOD_FENCE.column, row)),
  ...NOOK_FENCE.map(([column, row]) => tileAt(column, row)),
];

export { fixedWalls };
