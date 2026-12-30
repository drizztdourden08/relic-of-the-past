/* @layer renderer-components @kind logic */
import { waterFeed } from '@rotp/game-core';
import { paintHdWater } from './paint-hd-water';
import type { WaterDraw } from './useHdWater.type';

const waterOfRoom = ({ canvas, ...draw }: Omit<WaterDraw, 'isLit'>): HTMLCanvasElement | null => {
  const isRoom = waterFeed.scene?.places.some((place) => place.isRoom) === true;
  return isRoom && paintHdWater(draw) ? canvas : null;
};

export { waterOfRoom };
