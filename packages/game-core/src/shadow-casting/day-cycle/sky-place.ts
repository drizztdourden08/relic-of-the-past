/* @layer bridge-wasm @kind logic */
import { ANGLE_STEP, HORIZON_SHARE, MOON_PATH, SUN_PATH } from './day-cycle.constants';
import type { SkyPlace } from './day-cycle.type';
import { skyWay } from './sky-way';

const inSteps = (angle: number): number => Math.round(angle / ANGLE_STEP) * ANGLE_STEP;

const skyPlace = (hour: number): SkyPlace => {
  const { isDay, way } = skyWay(hour);
  const { from, turn, lowest, highest } = isDay ? SUN_PATH : MOON_PATH;
  const edge = Math.min(1, Math.min(way, 1 - way) / HORIZON_SHARE);
  const rayDirection = from + turn * way;
  return {
    rayDirection, direction: inSteps(rayDirection), elevation: inSteps(lowest + (highest - lowest) * Math.sin(way * Math.PI)),
    share: edge * edge * (3 - 2 * edge),
  };
};

export { skyPlace };
