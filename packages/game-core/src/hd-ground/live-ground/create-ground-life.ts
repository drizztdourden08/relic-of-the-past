/* @layer bridge-wasm @kind logic */
import { windNow } from '../../wind-now';
import { createFollowMovers, footOf } from '../ground-movers';
import type { GroundLife, GroundLook } from './live-ground.type';

const createGroundLife = (): ((look: GroundLook) => GroundLife) => {
  const moversAt = createFollowMovers();
  return ({ core: { casts, mask, mainModule }, left, top, time }) => {
    windNow.step({ time, mainModule, middle: [left + mask.width / 2, top + mask.height / 2] });
    return { wind: windNow.uniforms(), movers: moversAt({ casts, left, top, time }), footRows: casts.map(footOf) };
  };
};

export { createGroundLife };
