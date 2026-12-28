/* @layer shared-game @kind logic */
import { DIG_TILE_ROWS, MAP_ROW_BYTES, MAP_TILE_BYTES } from './flute-dig-spot.constants';

const digTiles = (): readonly number[] =>
  DIG_TILE_ROWS.flatMap(({ row, runs }) =>
    runs.flatMap(([first, last]) =>
      Array.from({ length: last - first + 1 }, (_, step) => row * MAP_ROW_BYTES + (first + step) * MAP_TILE_BYTES)));

export { digTiles };
