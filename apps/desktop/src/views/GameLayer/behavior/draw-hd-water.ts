/* @layer renderer-components @kind logic */
import { waterFeed } from '@rotp/game-core';
import { paintHdWater } from './paint-hd-water';
import type { WaterDraw } from './useHdWater.type';

const drawHdWater = ({ canvas, isLit, ...draw }: WaterDraw): boolean => {
  if (!isLit && waterFeed.exit && !waterFeed.scene) draw.renderer.prepareExit(waterFeed.exit);
  const isDrawn = !isLit && paintHdWater(draw);
  canvas.hidden = !isDrawn;
  return isDrawn;
};

export { drawHdWater };
