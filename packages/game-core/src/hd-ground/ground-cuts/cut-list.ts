/* @layer bridge-wasm @kind logic */
import { MOST_CUTS } from './ground-cuts.constants';
import type { Cut } from './ground-cuts.type';

const PARTS = 4;

const cutList = (cuts: readonly Cut[], time: number): Float32Array => {
  const list = new Float32Array(MOST_CUTS * PARTS);
  for (const [at, cut] of cuts.slice(-MOST_CUTS).entries()) list.set([cut.x, cut.y, (time - cut.time) / 1000, 1], at * PARTS);
  return list;
};

export { cutList };
