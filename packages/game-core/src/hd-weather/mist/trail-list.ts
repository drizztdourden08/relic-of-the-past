/* @layer bridge-wasm @kind logic */
import { PARTED, PARTS, TRAIL_POINTS } from './mist.constants';
import type { Trail } from './mist.type';

const trailList = (trail: Trail): Float32Array => {
  const list = new Float32Array(TRAIL_POINTS * PARTS);
  for (const [at, { x, y, left }] of trail.entries()) list.set([x, y, PARTED * left], at * PARTS);
  return list;
};

export { trailList };
