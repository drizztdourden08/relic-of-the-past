/* @layer bridge-wasm @kind logic */
import { skyPlace } from '../../shadow-casting/day-cycle/sky-place';
import { SUNRISE, SUNSET } from '../../shadow-casting/day-cycle/day-cycle.constants';
import { HIDDEN_SUN } from './leaf-paint.constants';
import type { LeafFrame } from './leaf-paint.type';

const RADIANS = Math.PI / 180;

const sunFall = (hour: number | null): LeafFrame['sun'] => {
  const now = hour ?? HIDDEN_SUN.hour, { direction, elevation, share } = skyPlace(now), isDay = now >= SUNRISE && now < SUNSET;
  const flat = Math.tan(Math.max(HIDDEN_SUN.lowest, elevation) * RADIANS), way = direction * RADIANS;
  return [-Math.cos(way) / flat, -Math.sin(way) / flat, 0, (isDay ? 1 : HIDDEN_SUN.night) * share];
};

export { sunFall };
