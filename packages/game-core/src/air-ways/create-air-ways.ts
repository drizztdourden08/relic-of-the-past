/* @layer bridge-wasm @kind logic */
import type { WindAir } from '../wind-now';
import { CALM_UNTIL, CROWN_PX, LONGEST_STEP_MS, SKY_PX, STRONG_FROM } from './air-ways.constants';
import type { AirNow, AirWays, Way } from './air-ways.type';

const createAirWays = (air: () => Pick<WindAir, 'strength' | 'way'>): AirWays => {
  let now: AirNow = { crown: [0, 0], sky: [0, 0], more: 0 }, last = -1;

  const farther = ([x, y]: Way, [wayX, wayY]: Way, far: number): Way => [x + wayX * far, y + wayY * far];

  return {
    at: (time) => {
      if (time === last) return now;
      const seconds = last < 0 ? 0 : Math.min(LONGEST_STEP_MS, Math.max(0, time - last)) / 1000, { strength, way } = air();
      const over = Math.max(0, strength - CALM_UNTIL), part = Math.min(1, over / (STRONG_FROM - CALM_UNTIL));
      last = time;
      now = {
        crown: farther(now.crown, way, (CROWN_PX.calm + CROWN_PX.perStep * over) * seconds),
        sky: farther(now.sky, way, (SKY_PX.calm + SKY_PX.perStep * over) * seconds),
        more: part * part * (3 - 2 * part),
      };
      return now;
    },
  };
};

export { createAirWays };
