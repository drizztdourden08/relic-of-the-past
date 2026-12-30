/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaSize, CliffFaces, FaceLooks, Nearest } from './height-scene.type';

const faceLooks = ({ cols, rows, width }: AreaSize, { pixels }: CliffFaces, foot: Nearest): FaceLooks => {
  const x = new Float32Array(cols * rows), y = new Float32Array(cols * rows);
  for (const at of pixels) {
    const away = foot.far[at] ?? Infinity;
    if (away === Infinity) continue;
    const cell = Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX);
    x[cell] = (x[cell] ?? 0) + (foot.across[at] ?? 0) / away;
    y[cell] = (y[cell] ?? 0) + (foot.down[at] ?? 0) / away;
  }
  const around = (values: Float32Array): Float32Array => values.map((_, cell) => {
    const col = cell % cols;
    let sum = 0;
    for (let row = -1; row <= 1; row += 1) {
      for (let side = -1; side <= 1; side += 1) if (col + side >= 0 && col + side < cols) sum += values[cell + row * cols + side] ?? 0;
    }
    return sum;
  });
  const smooth = { x: around(x), y: around(y) };
  const between = (values: Float32Array, at: number): number => {
    const across = (at % width) / TILE_PX - 0.5, down = Math.floor(at / width) / TILE_PX - 0.5;
    const col = Math.floor(across), row = Math.floor(down), right = across - col, below = down - row;
    const one = (c: number, r: number): number => (c < 0 || c >= cols ? 0 : values[r * cols + c] ?? 0);
    return (one(col, row) * (1 - right) + one(col + 1, row) * right) * (1 - below) + (one(col, row + 1) * (1 - right) + one(col + 1, row + 1) * right) * below;
  };
  return (at) => {
    const across = between(smooth.x, at), down = between(smooth.y, at), long = Math.hypot(across, down);
    return long < 0.01 ? [0, 0] : [across / long, down / long];
  };
};

export { faceLooks };
