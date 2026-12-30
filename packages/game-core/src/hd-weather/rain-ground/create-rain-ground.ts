/* @layer bridge-wasm @kind logic */
import { readCoreLight } from '../../shadow-casting/core-frame';
import { LOOK_EVERY, NO_GROUND } from './rain-ground.constants';
import { rainGroundOf } from './rain-ground-of';
import type { RainGround } from './rain-ground.type';

const createRainGround = (): { at: (area: number, time: number) => RainGround } => {
  const now: { ground: RainGround; area: number; time: number; sinceLook: number } = { ground: NO_GROUND, area: -1, time: -1, sinceLook: 0 };
  return {
    at: (area, time) => {
      if (time === now.time) return now.ground;
      now.time = time;
      now.sinceLook += 1;
      if (area === now.area && now.sinceLook < LOOK_EVERY) return now.ground;
      const tiles = readCoreLight()?.tiles() ?? null;
      if (tiles) Object.assign(now, { ground: rainGroundOf(tiles, area), area, sinceLook: 0 });
      return now.ground;
    },
  };
};

export { createRainGround };
