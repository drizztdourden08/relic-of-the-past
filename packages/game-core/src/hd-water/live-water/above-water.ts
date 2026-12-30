/* @layer bridge-wasm @kind logic */
import { isWaterAttribute, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { smallThings } from '../water-ground/small-things';
import { BANK_PX, COLUMNS_A_STEP, HIGHEST, LEAST_BANK, POST_PX, SHORE_PX } from './live-water.constants';
import type { HeightStep, LandColumn, Shore } from './live-water.type';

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

const shoreAt = (from: number, level: number, { ownAt, isWet, isThing }: LandColumn): Shore => {
  if (isThing(from)) return 'post';
  let highest = ownAt(from);
  for (let y = from - 1; y >= Math.max(0, from - BANK_PX) && !isWet(y); y -= 1) highest = Math.max(highest, ownAt(y));
  return highest - level < LEAST_BANK ? 'bank' : 'cliff';
};

const mirroredHeight = (rise: number, shore: Shore): number => {
  if (rise === -Infinity || (shore === 'post' && rise < POST_PX)) return 0;
  return Math.min(HIGHEST, Math.max(shore === 'bank' ? LEAST_BANK : 0, rise));
};

const columnHeights = (rows: number, column: LandColumn): number[] => {
  const level = createLevel(), out: number[] = [];
  let shore: Shore = 'post', wasWet = true;
  for (let y = rows - 1; y >= 0; y -= 1) {
    const own = column.ownAt(y), wet = column.isWet(y), line = wet ? level.wet(own) : level.dry();
    if (wet) shore = 'post';
    else if (wasWet) shore = shoreAt(y, line, column);
    wasWet = wet;
    out[y] = mirroredHeight(Math.round(own - line), shore);
  }
  return out;
};

const aboveWater = ({ surface, width, height }: LightScene, { attributes, cols }: Pick<AreaPixels, 'attributes' | 'cols'>): HeightStep => {
  const heights = new Uint8Array(width * height), wet = Uint8Array.from(attributes, (attribute) => (isWaterAttribute(attribute) ? 1 : 0)), things = smallThings(wet, cols);
  const columnOf = (x: number): LandColumn => {
    const cellAt = (y: number): number => Math.floor(y / TILE_PX) * cols + Math.floor(x / TILE_PX);
    return { ownAt: (y) => surface[(y * width + x) * SURFACE_CHANNELS + 1] ?? 0, isWet: (y) => wet[cellAt(y)] === 1, isThing: (y) => (things[cellAt(y)] ?? 0) > 0 };
  };
  let next = 0;
  return () => {
    for (const to = Math.min(width, next + COLUMNS_A_STEP); next < to; next += 1) {
      for (const [y, tall] of columnHeights(height, columnOf(next)).entries()) heights[y * width + next] = tall;
    }
    return next >= width ? heights : null;
  };
};

export { aboveWater };
