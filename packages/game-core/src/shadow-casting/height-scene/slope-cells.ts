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
  const besides = (cell: number): number[] => {
    const col = cell % cols, rowEnds = [col > 0 ? cell - 1 : -1, col < cols - 1 ? cell + 1 : -1];
    return [...rowEnds, cell - cols, cell + cols].filter((next) => next >= 0 && next < tiles.length);
  };
  const average = (near: readonly number[]): number => {
    let sum = 0, known = 0;
    for (const next of near) {
      const height = heights[next] ?? NaN;
      if (Number.isNaN(height)) continue;
      sum += height;
      known += 1;
    }
    return known > 0 ? sum / known : NaN;
  };
  const slopes = tiles.flatMap((tile, cell) => (tile === null || tile === 'eased' ? [{ cell, near: besides(cell) }] : []));
  for (let round = 0; round < SMOOTHING_ROUNDS; round += 1) for (const { cell, near } of slopes) heights[cell] = average(near);
  const isEnd = nearSlopes(area, tiles);
  const ends = tiles.flatMap((_, cell) => (isEnd[cell] === 1 && !Number.isNaN(heights[cell] ?? NaN) ? [{ cell, near: besides(cell) }] : []));
  for (let round = 0; round < SLOPE_ROUNDING; round += 1) for (const { cell, near } of ends) heights[cell] = ((heights[cell] ?? 0) + average(near)) / 2;
  return heights;
};

export { slopeCells };
