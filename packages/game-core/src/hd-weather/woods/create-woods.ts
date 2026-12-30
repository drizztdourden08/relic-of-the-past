/* @layer bridge-wasm @kind logic */
import { readCoreLight } from '../../shadow-casting/core-frame';
import { grow } from './grow';
import { standingInSteps } from './standing-in-steps';
import type { Growing, Standing, Woods } from './woods.type';

const createWoods = (): Woods => {
  const now: { growing: Growing<Standing>; time: number } = { growing: { land: '', next: null, found: null, sinceLook: 0, looks: 0 }, time: -1 };
  return {
    standing: (area, time) => {
      if (time === now.time) return now.growing.found;
      now.time = time;
      const tiles = readCoreLight()?.tiles() ?? null;
      return tiles ? grow(now.growing, `${area}:${tiles.cols}`, () => standingInSteps(tiles, area)) : now.growing.found;
    },
  };
};

export { createWoods };
