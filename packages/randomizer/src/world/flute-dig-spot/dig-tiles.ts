/* @layer shared-game @kind logic */
import { DIG_TILE_ROWS, MAP_ROW_BYTES, MAP_TILE_BYTES } from './flute-dig-spot.constants';
import { grovePartOf } from './grove-part-of';

const digTiles = (parts: readonly string[]): readonly number[] =>
  DIG_TILE_ROWS.flatMap(({ row, runs }) =>
    runs.flatMap(([first, last]) =>
      Array.from({ length: last - first + 1 }, (_, step) => first + step)
        .filter((column) => parts.includes(grovePartOf(row, column)))
        .map((column) => row * MAP_ROW_BYTES + column * MAP_TILE_BYTES)));

export { digTiles };
