/* @layer bridge-wasm @kind logic */
import { LOWEST_CLIFF, SLOPE_ROUNDING, SMOOTHING_ROUNDS } from './height-scene.constants';
import type { AreaSize, CliffSides, LevelCell } from './height-scene.type';
import { nearSlopes } from './near-slopes';

const slopeCells = (area: AreaSize, tiles: readonly LevelCell[], { low, high }: CliffSides): Float32Array => {
  const { cols } = area;
  const heights = Float32Array.from(tiles, (tile, cell) => {
    if (typeof tile === 'number') return tile;
    return tile === 'cliff' && (high[cell] ?? 0) - (low[cell] ?? 0) < LOWEST_CLIFF ? (low[cell] ?? 0) : NaN;
  });
  const average = (cell: number): number => {
    const col = cell % cols;
    let sum = 0, known = 0;
    for (let way = 0; way < 4; way += 1) {
      if ((way === 0 && col === 0) || (way === 1 && col === cols - 1)) continue;
      const height = heights[way === 0 ? cell - 1 : way === 1 ? cell + 1 : way === 2 ? cell - cols : cell + cols];
      if (height === undefined || height !== height) continue;
      sum += height;
      known += 1;
    }
    return known > 0 ? sum / known : NaN;
  };
  const slopes = tiles.flatMap((tile, cell) => (tile === null || tile === 'eased' ? [cell] : []));
  for (let round = 0; round < SMOOTHING_ROUNDS; round += 1) for (const cell of slopes) heights[cell] = average(cell);
  const near = nearSlopes(area, tiles), ends = Array.from(near.keys()).filter((cell) => near[cell] === 1 && !Number.isNaN(heights[cell] ?? NaN));
  for (let round = 0; round < SLOPE_ROUNDING; round += 1) for (const cell of ends) heights[cell] = ((heights[cell] ?? 0) + average(cell)) / 2;
  return heights;
};

export { slopeCells };
