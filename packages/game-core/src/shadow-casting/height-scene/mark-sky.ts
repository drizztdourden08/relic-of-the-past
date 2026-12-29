/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { FULL_MARK } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const markSky = ({ sky, water }: SceneDraft, levels: readonly GroundLevel[], { width }: AreaPixels): void => {
  for (const { level, runs } of levels) {
    if (level !== 'sky') continue;
    for (const [tileRow, from, to] of runs) {
      for (let row = tileRow * TILE_PX; row < (tileRow + 1) * TILE_PX; row += 1) {
        const start = row * width + from * TILE_PX, end = row * width + (to + 1) * TILE_PX;
        sky.fill(FULL_MARK, start, end);
        water.fill(0, start, end);
      }
    }
  }
};

export { markSky };
