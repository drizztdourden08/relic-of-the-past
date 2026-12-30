/* @layer renderer-components @kind logic */
import { paintHdWater } from './paint-hd-water';
import type { WaterDraw } from './useHdWater.type';

const drawHdWater = ({ canvas, isLit, ...draw }: WaterDraw): boolean => {
  const isDrawn = !isLit && paintHdWater(draw);
  canvas.hidden = !isDrawn;
  return isDrawn;
};

export { drawHdWater };
