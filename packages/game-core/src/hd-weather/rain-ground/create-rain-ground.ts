/* @layer bridge-wasm @kind logic */
import { joinsLands } from '../../fluid/place-tiles';
import { readCoreLight } from '../../shadow-casting/core-frame';
import { LOOK_EVERY, NO_GROUND } from './rain-ground.constants';
import { createJoinedRainGround } from './create-joined-rain-ground';
import { rainGroundOf } from './rain-ground-of';
import type { RainGround } from './rain-ground.type';

const createRainGround = (): { at: (area: number, time: number) => RainGround } => {
  const now: { ground: RainGround; area: number; time: number; sinceLook: number; isJoined: boolean } = { ground: NO_GROUND, area: -1, time: -1, sinceLook: 0, isJoined: false }, joined = createJoinedRainGround();
  const isKnown = (area: number): boolean => area === now.area && now.sinceLook < LOOK_EVERY && !now.isJoined;
  return {
    at: (area, time) => {
      if (time === now.time) return now.ground;
      now.time = time;
      now.sinceLook += 1;
      if (isKnown(area)) return now.ground;
      const core = readCoreLight();
      if (core && joinsLands(core.mainModule, now.isJoined)) {
        Object.assign(now, { ground: joined.follow(core) ?? now.ground, area, isJoined: true });
        return now.ground;
      }
      joined.rest();
      now.isJoined = false;
      const tiles = core?.tiles() ?? null;
      if (tiles) Object.assign(now, { ground: rainGroundOf(tiles, area), area, sinceLook: 0 });
      return now.ground;
    },
  };
};

export { createRainGround };
