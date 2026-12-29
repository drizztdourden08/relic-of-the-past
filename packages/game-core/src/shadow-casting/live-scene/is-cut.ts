/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { DARK_WORLD_BIT, NO_AREA } from './live-scene.constants';

// A scroll to the next area keeps the old one in the picture, so its light may fade there. Anything else is another picture at once.
const isCut = (lit: number, { area, submodule }: Pick<CoreLightFrame, 'area' | 'submodule'>): boolean => {
  if (lit === NO_AREA || lit === area) return false;
  return area === NO_AREA || submodule === 0 || ((lit ^ area) & DARK_WORLD_BIT) !== 0;
};

export { isCut };
