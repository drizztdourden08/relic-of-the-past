/* @layer shared-game @kind logic */
import type { TileMap } from '../maze.type';
import { tileAt } from '../tile-at';
import { FIELD_RUNS } from './field-tiles.constants';

const emptyField = (): TileMap => {
  const field: TileMap = new Map();
  for (const [column, row, tiles] of FIELD_RUNS) tiles.forEach((tile, step) => field.set(tileAt(column + step, row), tile));
  return field;
};

export { emptyField };
