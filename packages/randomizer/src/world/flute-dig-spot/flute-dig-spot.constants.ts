/* @layer shared-game @kind constants */
import type { DigTileRow, GroveBand } from './flute-dig-spot.type';

const GROVE_ROWS: readonly GroveBand[] = [{ name: 'south', from: 21 }, { name: 'middle', from: 14 }, { name: 'north', from: 0 }];

const GROVE_COLUMNS: readonly GroveBand[] = [{ name: 'east', from: 20 }, { name: 'middle', from: 12 }, { name: 'west', from: 0 }];

const DIG_TILE_ROWS: readonly DigTileRow[] = [
  { row: 5, runs: [[14, 15]] },
  { row: 8, runs: [[9, 11], [18, 23]] },
  { row: 9, runs: [[8, 11], [17, 23]] },
  { row: 10, runs: [[8, 11], [17, 23]] },
  { row: 11, runs: [[11, 18], [23, 24]] },
  { row: 12, runs: [[11, 17], [23, 24]] },
  { row: 13, runs: [[11, 17], [23, 24]] },
  { row: 14, runs: [[11, 11], [17, 17], [23, 26]] },
  { row: 15, runs: [[5, 5], [11, 11], [17, 17], [23, 26]] },
  { row: 16, runs: [[5, 11], [13, 26]] },
  { row: 17, runs: [[5, 27]] },
  { row: 18, runs: [[5, 6], [11, 19], [24, 27]] },
  { row: 19, runs: [[5, 5], [11, 18], [24, 26]] },
  { row: 20, runs: [[5, 5], [11, 18], [24, 26]] },
  { row: 21, runs: [[11, 18], [24, 25]] },
  { row: 22, runs: [[11, 13], [18, 18], [24, 24]] },
  { row: 23, runs: [[8, 12], [18, 24]] },
  { row: 24, runs: [[11, 12], [18, 24]] },
  { row: 25, runs: [[11, 12], [18, 23]] },
  { row: 26, runs: [[11, 12], [18, 23]] },
  { row: 27, runs: [[13, 16]] },
  { row: 28, runs: [[13, 15]] },
  { row: 29, runs: [[13, 15]] },
];

const MAP_ROW_BYTES = 128;
const MAP_TILE_BYTES = 2;

export { DIG_TILE_ROWS, GROVE_COLUMNS, GROVE_ROWS, MAP_ROW_BYTES, MAP_TILE_BYTES };
