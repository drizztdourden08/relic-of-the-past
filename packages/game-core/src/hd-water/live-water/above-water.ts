/* @layer bridge-wasm @kind logic */
import { isWaterAttribute, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { BANK_PX, COLUMNS_A_STEP, HIGHEST, LEAST_BANK, POST_PX, SHORE_PX } from './live-water.constants';
import type { HeightStep, RowHeight, Shore } from './live-water.type';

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

const shoreAt = (from: number, level: number, ownAt: RowHeight, isWet: (y: number) => boolean): Shore => {
  let rows = 1, highest = ownAt(from);
  while (rows < BANK_PX && from - rows >= 0 && !isWet(from - rows)) {
    highest = Math.max(highest, ownAt(from - rows));
    rows += 1;
  }
  if (rows < BANK_PX) return 'post';
  return highest - level < LEAST_BANK ? 'bank' : 'cliff';
};

const mirroredHeight = (rise: number, shore: Shore): number => {
  if (rise === -Infinity || (shore === 'post' && rise < POST_PX)) return 0;
  return Math.min(HIGHEST, Math.max(shore === 'bank' ? LEAST_BANK : 0, rise));
};

const columnHeights = (rows: number, ownAt: RowHeight, isWet: (y: number) => boolean): number[] => {
  const level = createLevel(), out: number[] = [];
  let shore: Shore = 'post', wasWet = true;
  for (let y = rows - 1; y >= 0; y -= 1) {
    const own = ownAt(y), wet = isWet(y), line = wet ? level.wet(own) : level.dry();
    if (wet) shore = 'post';
    else if (wasWet) shore = shoreAt(y, line, ownAt, isWet);
    wasWet = wet;
    out[y] = mirroredHeight(Math.round(own - line), shore);
  }
  return out;
};

const aboveWater = ({ surface, width, height }: LightScene, { attributes, cols }: Pick<AreaPixels, 'attributes' | 'cols'>): HeightStep => {
  const heights = new Uint8Array(width * height);
  let next = 0;
  return () => {
    for (const to = Math.min(width, next + COLUMNS_A_STEP); next < to; next += 1) {
      const x = next, col = Math.floor(x / TILE_PX);
      const column = columnHeights(
        height, (y) => surface[(y * width + x) * SURFACE_CHANNELS + 1] ?? 0, (y) => isWaterAttribute(attributes[Math.floor(y / TILE_PX) * cols + col] ?? 0),
      );
      for (const [y, tall] of column.entries()) heights[y * width + x] = tall;
    }
    return next >= width ? heights : null;
  };
};

export { aboveWater };
