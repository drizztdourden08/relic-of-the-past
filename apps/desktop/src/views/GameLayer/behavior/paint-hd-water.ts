/* @layer renderer-components @kind logic */
import { waterFeed } from '@rotp/game-core';
import { litSize } from './lit-size';
import { PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { WaterDraw } from './useHdWater.type';

const paintHdWater = ({ renderer, picture, step }: Omit<WaterDraw, 'isLit' | 'canvas'>): boolean => {
  const { scene } = waterFeed, quality = PICTURE_STEPS[step];
  if (!scene || !picture || !quality) return false;
  const { width, height } = litSize(picture, quality.longestSide);
  renderer.resize(width, height);
  renderer.render(picture, scene);
  return true;
};

export { paintHdWater };
