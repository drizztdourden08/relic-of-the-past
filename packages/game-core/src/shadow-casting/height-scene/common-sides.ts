/* @layer bridge-wasm @kind logic */
import type { AreaSize, CliffSides, LevelCell } from './height-scene.type';
import { SIDE_LOOK } from './height-scene.constants';

const commonSides = ({ cols, rows }: AreaSize, tiles: readonly LevelCell[], { low, high }: CliffSides): CliffSides => {
  const middleOf = (values: Float32Array, cell: number): number => {
    const col = cell % cols, row = Math.floor(cell / cols), near: number[] = [];
    for (let y = Math.max(0, row - SIDE_LOOK); y <= Math.min(rows - 1, row + SIDE_LOOK); y += 1) {
      for (let x = Math.max(0, col - SIDE_LOOK); x <= Math.min(cols - 1, col + SIDE_LOOK); x += 1) {
        if (tiles[y * cols + x] === 'cliff') near.push(values[y * cols + x] ?? 0);
      }
    }
    return near.sort((a, b) => a - b)[Math.floor(near.length / 2)] ?? 0;
  };
  const common = (values: Float32Array): Float32Array => values.map((value, cell) => (tiles[cell] === 'cliff' ? middleOf(values, cell) : value));
  return { low: common(low), high: common(high) };
};

export { commonSides };
