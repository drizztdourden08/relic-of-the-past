/* @layer renderer-lib @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import { LAND_END, LAND_START, MAP_MIDDLE, WHOLE_MAP } from './world-page.constants';

const kept = (at: number, half: number): number => {
  const [low, high] = [LAND_START + half, LAND_END - half];
  return low > high ? MAP_MIDDLE : Math.min(high, Math.max(low, at));
};

const worldSight = (at: { x: number; y: number }, zoom: number): WorldMapSight => {
  const tall = WHOLE_MAP / zoom;
  return zoom <= 1 ? { x: MAP_MIDDLE, y: MAP_MIDDLE, tall } : { x: kept(at.x, tall / 2), y: kept(at.y, tall / 2), tall };
};

export { worldSight };
