/* @layer renderer-components @kind logic */
import { waterFeed } from '@rotp/game-core';
import { litSize } from './lit-size';
import { PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { WaterDraw } from './useHdWater.type';

const drawHdWater = ({ renderer, canvas, picture, isLit, step }: WaterDraw): boolean => {
  const { scene } = waterFeed, quality = PICTURE_STEPS[step];
  canvas.hidden = isLit || !scene || !picture || !quality;
  if (canvas.hidden || !scene || !picture || !quality) return false;
  const { width, height } = litSize(picture, quality.longestSide);
  renderer.resize(width, height);
  renderer.render(picture, scene);
  return true;
};

export { drawHdWater };
