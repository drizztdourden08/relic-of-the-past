/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';

const changedCells = (known: Uint16Array, { words, cols, rows, stride }: AreaTiles): number[] => {
  const changed: number[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) if (known[row * stride + col] !== words[row * stride + col]) changed.push(row * cols + col);
  }
  return changed;
};

export { changedCells };
