/* @layer bridge-wasm @kind logic */
import { isWaterAttribute, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { BANK_PX, HIGHEST, LEAST_BANK, POST_PX, SHORE_PX } from './live-water.constants';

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

const landAbove = (from: number, isWet: (y: number) => boolean): number => {
  let to = from;
  while (to > 0 && from - to < BANK_PX && !isWet(to - 1)) to -= 1;
  return from - to;
};

const aboveWater = ({ surface, width, height }: LightScene, { attributes, cols }: Pick<AreaPixels, 'attributes' | 'cols'>): Uint8Array => {
  const heights = new Uint8Array(width * height);
  for (let x = 0; x < width; x += 1) {
    const level = createLevel(), col = Math.floor(x / TILE_PX);
    const isWet = (y: number): boolean => isWaterAttribute(attributes[Math.floor(y / TILE_PX) * cols + col] ?? 0);
    let land = 0;
    for (let y = height - 1; y >= 0; y -= 1) {
      const at = y * width + x, own = surface[at * SURFACE_CHANNELS + 1] ?? 0, wet = isWet(y);
      if (!wet && (y === height - 1 || isWet(y + 1))) land = landAbove(y, isWet);
      const line = wet ? level.wet(own) : level.dry(), rise = Math.round(own - line), isBank = !wet && land >= BANK_PX;
      if (line === Infinity || (!isBank && rise < POST_PX)) continue;
      heights[at] = Math.min(HIGHEST, isBank ? Math.max(LEAST_BANK, rise) : rise);
    }
  }
  return heights;
};

export { aboveWater };
