/* @layer bridge-wasm @kind logic */
import { ANGLE_STEP, HORIZON_SHARE, HOURS, MOON_PATH, SUNRISE, SUNSET, SUN_PATH } from './day-cycle.constants';
import type { SkyPlace } from './day-cycle.type';

const inSteps = (angle: number): number => Math.round(angle / ANGLE_STEP) * ANGLE_STEP;

const skyPlace = (hour: number): SkyPlace => {
  const isDay = hour >= SUNRISE && hour < SUNSET;
  const { from, turn, lowest, highest } = isDay ? SUN_PATH : MOON_PATH;
  const start = isDay ? SUNRISE : SUNSET, length = isDay ? SUNSET - SUNRISE : HOURS - SUNSET + SUNRISE;
  const way = ((hour - start + HOURS) % HOURS) / length;
  const edge = Math.min(1, Math.min(way, 1 - way) / HORIZON_SHARE);
  return {
    direction: inSteps(from + turn * way), elevation: inSteps(lowest + (highest - lowest) * Math.sin(way * Math.PI)),
    share: edge * edge * (3 - 2 * edge),
  };
};

export { skyPlace };
