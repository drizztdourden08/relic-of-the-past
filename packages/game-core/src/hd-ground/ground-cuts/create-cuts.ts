/* @layer bridge-wasm @kind logic */
import { CHIPS_FLY_MS } from './ground-cuts.constants';
import type { Cut, Cuts } from './ground-cuts.type';

const createCuts = (): Cuts => {
  let cuts: readonly Cut[] = [];
  return {
    add: (spots, [left, top], time) => { cuts = [...cuts, ...spots.map(({ x, y }) => ({ x: x + left, y: y + top, time }))]; },
    at: (time) => {
      if (cuts.length > 0) cuts = cuts.filter((cut) => time >= cut.time && time - cut.time < CHIPS_FLY_MS);
      return cuts;
    },
  };
};

export { createCuts };
