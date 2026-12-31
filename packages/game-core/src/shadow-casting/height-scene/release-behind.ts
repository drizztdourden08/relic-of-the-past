/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { SceneDraft } from './height-scene.type';

const releaseBehind = ({ footing, rise, normalX, normalY, leaves }: SceneDraft, { behind }: AreaPixels): void => {
  if (!behind) return;
  for (const [cell, mark] of behind.entries()) if (mark !== 0) for (const values of [footing, rise, normalX, normalY, leaves]) values[cell] = 0;
};

export { releaseBehind };
