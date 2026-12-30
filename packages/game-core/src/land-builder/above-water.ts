/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../shadow-casting/height-scene/height-scene.constants';
import { HIGHEST } from './land-builder.constants';

const aboveWater = ({ surface, width, height }: LightScene, waterLevel: number): Uint8Array => {
  const heights = new Uint8Array(width * height);
  for (let cell = 0, at = 1; cell < heights.length; cell += 1, at += SURFACE_CHANNELS) {
    heights[cell] = Math.min(HIGHEST, Math.max(0, (surface[at] ?? 0) - waterLevel + 0.5));
  }
  return heights;
};

export { aboveWater };
