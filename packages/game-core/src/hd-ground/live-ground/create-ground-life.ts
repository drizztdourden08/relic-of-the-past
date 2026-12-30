/* @layer bridge-wasm @kind logic */
import { createWind, WIND_SEED, windHours } from '../../wind-now';
import { createFollowMovers, footOf } from '../ground-movers';
import { GLOOM_SHARE } from './live-ground.constants';
import type { GroundLife, GroundLook } from './live-ground.type';

const createGroundLife = (): ((look: GroundLook) => GroundLife) => {
  const moversAt = createFollowMovers(), wind = createWind(WIND_SEED);
  return ({ core: { casts, isRaining, mask }, weather: { rain, gloom }, dayMinutes, left, top, time }) => ({
    wind: wind.next({
      hours: windHours(Date.now(), dayMinutes), time, shower: isRaining ? 1 : Math.max(rain, gloom * GLOOM_SHARE),
      middle: [left + mask.width / 2, top + mask.height / 2],
    }),
    movers: moversAt({ casts, left, top, time }), footRows: casts.map(footOf),
  });
};

export { createGroundLife };
