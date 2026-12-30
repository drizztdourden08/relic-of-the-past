/* @layer bridge-wasm @kind logic */
import { groundLevelsOf } from '@rotp/game-data';
import type { ScreenShadowData } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { FULL_MARK } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const markSky = ({ sky, water }: SceneDraft, { screenId, levels }: ScreenShadowData, skyColors: readonly number[], { entries }: AreaPixels): void => {
  if (!groundLevelsOf(screenId)?.cells.includes('sky') && !levels.some(({ level }) => level === 'sky')) return;
  const colors = new Set(skyColors);
  water.fill(0);
  for (const [cell, entry] of entries.entries()) {
    if (colors.has(entry)) sky[cell] = FULL_MARK;
  }
};

export { markSky };
