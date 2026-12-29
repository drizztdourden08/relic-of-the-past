/* @layer shared-game @kind logic */
import { CELL_STEP, ROW_TILES } from '../maze-place.constants';

const STEPS = [-ROW_TILES, ROW_TILES, -1, 1].map((step) => step * CELL_STEP);

const neighbourCells = (cells: ReadonlySet<number>, cell: number): number[] =>
  STEPS.map((step) => cell + step)
    .filter((next) => cells.has(next) && Math.abs((next % ROW_TILES) - (cell % ROW_TILES)) <= CELL_STEP);

export { neighbourCells };
