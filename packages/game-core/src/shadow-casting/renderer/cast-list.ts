/* @layer bridge-wasm @kind logic */
import { CAST_LIMIT } from './renderer.constants';
import type { LitPlace } from './renderer.type';

const castList = ({ casts }: LitPlace): Float32Array => {
  const list = new Float32Array((CAST_LIMIT + 1) * 4);
  for (const { number, x, foot, ground, halfWidth } of casts) list.set([x, foot, ground, halfWidth], number * 4);
  return list;
};

export { castList };
