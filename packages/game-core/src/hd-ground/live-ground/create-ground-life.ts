/* @layer bridge-wasm @kind logic */
import { createFollowMovers, footOf } from '../ground-movers';
import { nextWind } from '../ground-sway';
import { NO_WIND } from './live-ground.constants';
import type { GroundLife, GroundLook } from './live-ground.type';

const createGroundLife = (): ((look: GroundLook) => GroundLife) => {
  const moversAt = createFollowMovers();
  let wind = NO_WIND;
  return ({ core: { casts, isRaining }, weather, left, top, time }) => {
    wind = nextWind(wind, isRaining ? { ...weather, rain: 1 } : weather, time);
    return { wind, movers: moversAt({ casts, left, top, time }), footRows: casts.map(footOf) };
  };
};

export { createGroundLife };
