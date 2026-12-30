/* @layer bridge-wasm @kind logic */
import { FOOT_LIMIT, PARTS } from './mist.constants';
import type { Foot } from './mist.type';

const feetList = (feet: readonly Foot[]): Float32Array => {
  const list = new Float32Array((FOOT_LIMIT + 1) * PARTS);
  for (const { number, row } of feet) if (number <= FOOT_LIMIT) list[number * PARTS] = row;
  return list;
};

export { feetList };
