/* @layer bridge-wasm @kind constants */
import type { WorldMapSide } from '../world-map';

const CLOUD_TONES: Readonly<Record<WorldMapSide, readonly number[]>> = {
  light: [0.74, 0.80, 0.90, 0.88, 0.92, 0.97, 0.99, 0.99, 1.0],
  dark: [0.47, 0.42, 0.55, 0.62, 0.57, 0.70, 0.78, 0.73, 0.85],
};

export { CLOUD_TONES };
