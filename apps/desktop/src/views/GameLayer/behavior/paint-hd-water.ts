/* @layer renderer-components @kind logic */
import { waterFeed } from '@rotp/game-core';
import { litSize } from './lit-size';
import { STEP_EFFECTS } from './useHdWater.constants';
import { PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { WaterDraw } from './useHdWater.type';

const paintHdWater = ({ renderer, picture, plain, step }: Omit<WaterDraw, 'isLit' | 'canvas'>): boolean => {
  const { scene } = waterFeed, quality = PICTURE_STEPS[step];
  if (!scene || !picture || !quality) return false;
  const { width, height } = litSize(picture, quality.longestSide);
  renderer.setEffects(STEP_EFFECTS[step] ?? 'plain');
  renderer.resize(width, height);
  renderer.render(plain ?? picture, scene);
  return true;
};

export { paintHdWater };
