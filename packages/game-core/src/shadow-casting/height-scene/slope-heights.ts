/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { LOWEST_CLIFF, SMOOTHING_ROUNDS } from './height-scene.constants';
import type { AreaSize, CliffSides, LevelCell } from './height-scene.type';

const slopeHeights = ({ cols, rows, width }: AreaSize, tiles: readonly LevelCell[], { low, high }: CliffSides): ((at: number) => number) => {
  const cells = Float32Array.from(tiles, (tile, cell) => {
    if (typeof tile === 'number') return tile;
    return tile === 'cliff' && (high[cell] ?? 0) - (low[cell] ?? 0) < LOWEST_CLIFF ? (low[cell] ?? 0) : NaN;
  });
  const besides = (cell: number): number[] => {
    const col = cell % cols;
    return [col > 0 ? cell - 1 : -1, col < cols - 1 ? cell + 1 : -1, cell - cols, cell + cols].filter((next) => next >= 0 && next < cells.length);
  };
  const slopes = tiles.flatMap((tile, cell) => (tile === null || tile === 'eased' ? [cell] : []));
  for (let round = 0; round < SMOOTHING_ROUNDS; round += 1) {
    for (const cell of slopes) {
      const known = besides(cell).map((next) => cells[next] ?? NaN).filter((height) => !Number.isNaN(height));
      if (known.length > 0) cells[cell] = known.reduce((sum, height) => sum + height, 0) / known.length;
    }
  }
  return (at) => {
    const across = (at % width) / TILE_PX - 0.4375, down = Math.floor(at / width) / TILE_PX - 0.4375;
    const col = Math.floor(across), row = Math.floor(down);
    let sum = 0, weight = 0;
    for (const [c, r] of [[col, row], [col + 1, row], [col, row + 1], [col + 1, row + 1]] as const) {
      const height = c < 0 || r < 0 || c >= cols || r >= rows ? NaN : cells[r * cols + c] ?? NaN;
      if (Number.isNaN(height)) continue;
      const share = (1 - Math.abs(across - c)) * (1 - Math.abs(down - r));
      sum += height * share;
      weight += share;
    }
    return weight > 0 ? sum / weight : NaN;
  };
};

export { slopeHeights };
