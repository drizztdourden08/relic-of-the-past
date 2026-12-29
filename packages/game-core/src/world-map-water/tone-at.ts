/* @layer bridge-wasm @kind logic */
import type { WaterTone } from './world-map-water.type';

const toneAt = (colours: Uint8ClampedArray, at: number): WaterTone =>
  [colours[at * 4] ?? 0, colours[at * 4 + 1] ?? 0, colours[at * 4 + 2] ?? 0];

export { toneAt };
