/* @layer bridge-wasm @kind logic */
import { HOURS, SUNRISE, SUNSET } from './day-cycle.constants';
import type { SkyWay } from './day-cycle.type';

const skyWay = (hour: number): SkyWay => {
  const isDay = hour >= SUNRISE && hour < SUNSET;
  const start = isDay ? SUNRISE : SUNSET, length = isDay ? SUNSET - SUNRISE : HOURS - SUNSET + SUNRISE;
  return { isDay, way: ((hour - start + HOURS) % HOURS) / length };
};

export { skyWay };
