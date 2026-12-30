/* @layer bridge-wasm @kind logic */
import { SHORES, SIDES } from './land-end.constants';
import type { ShoreBox } from './land-end.type';

const shoreList = (shores: readonly ShoreBox[]): Float32Array => {
  const list = new Float32Array(SHORES * SIDES);
  for (const [at, shore] of shores.slice(0, SHORES).entries()) list.set(shore, at * SIDES);
  return list;
};

export { shoreList };
