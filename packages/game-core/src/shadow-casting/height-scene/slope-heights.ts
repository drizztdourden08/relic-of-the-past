/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaSize } from './height-scene.type';

const slopeHeights = ({ cols, rows, width }: AreaSize, cells: Float32Array): ((at: number) => number) => {
  let sum = 0, weight = 0;
  const add = (col: number, row: number, share: number): void => {
    if (col < 0 || row < 0 || col >= cols || row >= rows) return;
    const height = cells[row * cols + col] ?? NaN;
    if (Number.isNaN(height)) return;
    sum += height * share;
    weight += share;
  };
  return (at) => {
    const across = (at % width) / TILE_PX - 0.4375, down = Math.floor(at / width) / TILE_PX - 0.4375;
    const col = Math.floor(across), row = Math.floor(down), right = across - col, below = down - row;
    sum = 0;
    weight = 0;
    add(col, row, (1 - right) * (1 - below));
    add(col + 1, row, right * (1 - below));
    add(col, row + 1, (1 - right) * below);
    add(col + 1, row + 1, right * below);
    return weight > 0 ? sum / weight : NaN;
  };
};

export { slopeHeights };
