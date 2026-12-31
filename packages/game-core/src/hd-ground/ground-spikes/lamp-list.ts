/* @layer bridge-wasm @kind logic */
import { LAMP_ROWS } from './ground-spikes.constants';
import type { SpikeLamp } from './ground-spikes.type';

const lampList = (lamps: readonly SpikeLamp[]): Float32Array => {
  const list = new Float32Array(LAMP_ROWS * 4);
  lamps.slice(0, LAMP_ROWS).forEach((lamp, at) => list.set(lamp, at * 4));
  return list;
};

export { lampList };
