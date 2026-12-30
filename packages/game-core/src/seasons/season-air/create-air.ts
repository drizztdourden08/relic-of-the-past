/* @layer bridge-wasm @kind logic */
import type { Stir } from '../season-movers';
import { addBlade } from './add-blade';
import { addLanding } from './add-landing';
import { addStorm } from './add-storm';
import { addWake } from './add-wake';
import { REACH_PX, SLANT, STORM } from './season-air.constants';
import type { Air, LiveBang, Offset } from './season-air.type';

const offsetTo = (from: { x: number; y: number }, x: number, y: number): Offset => {
  const across = x - from.x, down = (y - from.y) * SLANT;
  return { across, down, square: across * across + down * down };
};

const createAir = (): { next: (stir: Stir) => void; at: (x: number, y: number, z: number, who: number, own: number) => Air } => {
  const air: Air = { x: 0, y: 0, up: 0, kick: 0, kickX: 0, kickY: 0 };
  const now: { stir: Stir; storms: LiveBang[]; picture: number } = { stir: { movers: [], blade: null, bangs: [] }, storms: [], picture: 0 };
  return {
    next: (stir) => {
      now.stir = stir;
      now.picture += 1;
      now.storms = [...now.storms, ...stir.bangs.map(({ x, y }) => ({ x, y, age: 0 }))].map((storm) => ({ ...storm, age: storm.age + 1 })).filter(({ age }) => age <= STORM.pictures);
    },
    at: (x, y, z, who, own) => {
      Object.assign(air, { x: 0, y: 0, up: 0, kick: 0 });
      for (const mover of now.stir.movers) {
        const offset = offsetTo(mover, x, y);
        if (offset.square > REACH_PX * REACH_PX) continue;
        addLanding(air, mover, offset);
        addWake(air, mover, offset, { z, who, picture: now.picture });
      }
      if (now.stir.blade) addBlade(air, now.stir.blade, offsetTo(now.stir.blade, x, y), z);
      for (const storm of now.storms) addStorm(air, storm, { x, y }, own);
      return air;
    },
  };
};

export { createAir };
