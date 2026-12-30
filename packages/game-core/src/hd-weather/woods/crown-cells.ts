/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../shadow-casting/height-scene';
import { PLAN_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { CROWN_CELL } from './woods.constants';

const crownCells = ({ width, height, plan }: LightScene, cols: number, rows: number): Float32Array => {
  const share = new Float32Array(cols * rows), weight = 1 / (CROWN_CELL * CROWN_CELL);
  for (let y = 0; y < height; y += 1) {
    const row = Math.floor(y / CROWN_CELL) * cols;
    for (let x = 0; x < width; x += 1) {
      const cell = row + Math.floor(x / CROWN_CELL);
      share[cell] = (share[cell] ?? 0) + (plan[(y * width + x) * PLAN_CHANNELS + 1] ?? 0) * weight;
    }
  }
  return share;
};

export { crownCells };
