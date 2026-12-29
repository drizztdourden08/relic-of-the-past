/* @layer renderer-lib @kind logic */
import { GAME_PIXELS, LAND_START } from './world-page.constants';

const worldSpot = (x: number, y: number): { x: number; y: number } => ({
  x: LAND_START + x / GAME_PIXELS, y: LAND_START + y / GAME_PIXELS,
});

export { worldSpot };
