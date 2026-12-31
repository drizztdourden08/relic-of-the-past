/* @layer bridge-wasm @kind logic */
import { isFlying } from '../../fluid/place-tiles';
import { shownLands } from '../../fluid/shown-lands';
import { readCoreLight } from '../../shadow-casting/core-frame';
import { createJoinedWoods } from './create-joined-woods';
import { grow } from './grow';
import { standingInSteps } from './standing-in-steps';
import type { Growing, Standing, Woods } from './woods.type';

const createWoods = (): Woods => {
  const now: { growing: Growing<Standing>; time: number; isJoined: boolean } = { growing: { land: '', next: null, found: null, sinceLook: 0, looks: 0 }, time: -1, isJoined: false }, joined = createJoinedWoods();
  return {
    joined,
    standing: (area, time) => {
      if (time === now.time) return now.growing.found;
      now.time = time;
      if (shownLands().length > 0 || isFlying()) {
        now.growing.found = joined.follow(area);
        now.isJoined = true;
        return now.growing.found;
      }
      if (now.isJoined) Object.assign(now.growing, { land: '', next: null, found: null });
      if (now.isJoined) joined.rest();
      now.isJoined = false;
      const tiles = readCoreLight()?.tiles() ?? null;
      return tiles ? grow(now.growing, `${area}:${tiles.cols}`, () => standingInSteps(tiles, area)) : now.growing.found;
    },
  };
};

export { createWoods };
