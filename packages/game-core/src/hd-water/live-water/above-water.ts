/* @layer bridge-wasm @kind logic */
import { isWaterAttribute, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { HIGHEST, LEAST_BANK, POST_PX, SHORE_PX } from './live-water.constants';

const createLevel = (): { wet: (height: number) => number; dry: () => number } => {
  let low = Infinity, before = Infinity, run = 0, level = Infinity;
  return {
    wet: (height) => {
      if (run % SHORE_PX === 0) [before, low] = [low, Infinity];
      run += 1;
      low = Math.min(low, height);
      level = Math.min(low, before);
      return level;
    },
    dry: () => {
      if (run > 0) [low, before, run] = [Infinity, Infinity, 0];
      return level;
    },
  };
};

const aboveWater = ({ surface, width, height }: LightScene, { attributes, cols }: Pick<AreaPixels, 'attributes' | 'cols'>): Uint8Array => {
  const heights = new Uint8Array(width * height);
  for (let x = 0; x < width; x += 1) {
    const level = createLevel(), col = Math.floor(x / TILE_PX);
    for (let y = height - 1; y >= 0; y -= 1) {
      const at = y * width + x, own = surface[at * SURFACE_CHANNELS + 1] ?? 0;
      const isWet = isWaterAttribute(attributes[Math.floor(y / TILE_PX) * cols + col] ?? 0);
      const line = isWet ? level.wet(own) : level.dry(), rise = Math.round(own - line);
      if (line === Infinity || (isWet && rise < POST_PX)) continue;
      heights[at] = Math.min(HIGHEST, isWet ? rise : Math.max(LEAST_BANK, rise));
    }
  }
  return heights;
};

export { aboveWater };
