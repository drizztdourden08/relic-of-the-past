/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { FULL_MARK } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';
import { skyCells } from './sky-cells';

const markSky = ({ sky, water }: SceneDraft, screen: ScreenShadowData, skyColors: readonly number[], { entries, cols, rows, width }: AreaPixels): void => {
  const cells = skyCells(screen, cols, rows);
  if (!cells) return;
  const colors = new Set(skyColors);
  for (const [pixel, entry] of entries.entries()) {
    if (cells[Math.floor(pixel / width / TILE_PX) * cols + Math.floor((pixel % width) / TILE_PX)] !== 1) continue;
    water[pixel] = 0;
    if (colors.has(entry)) sky[pixel] = FULL_MARK;
  }
};

export { markSky };
