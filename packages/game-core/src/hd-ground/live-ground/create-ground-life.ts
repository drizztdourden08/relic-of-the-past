/* @layer bridge-wasm @kind logic */
import { windNow } from '../../wind-now';
import { createFollowMovers, footOf } from '../ground-movers';
import type { GroundLife, GroundLook } from './live-ground.type';

const createGroundLife = (): ((look: GroundLook) => GroundLife) => {
  const moversAt = createFollowMovers();
  return ({ core: { casts }, left, top, time }) => ({ wind: windNow.uniforms(), movers: moversAt({ casts, left, top, time }), footRows: casts.map(footOf) });
};

export { createGroundLife };
