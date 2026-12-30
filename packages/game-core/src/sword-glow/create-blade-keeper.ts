/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../shadow-casting/core-frame';
import { findBlade } from './blade-finding';
import { patchOf } from './blade-pass/patch-of';
import { createSparks } from './blade-sparks';
import { FIRST_GLOWING, LAST_GLOWING, LEVEL_POWER, PALE_LIGHT } from './sword-glow.constants';
import type { BladeLook, BladeNow, BladeWish, Point } from './sword-glow.type';

interface BladeFrame {
  core: CoreLightFrame;
  colors: { entries: Uint8Array; palette: Uint16Array } | null;
  world: Point;
  time: number;
  night: number;
  wish: BladeWish;
}

const darkness = ({ core: { room }, night }: BladeFrame): number => {
  if (room) return room.isDark ? 1 : PALE_LIGHT.litRoom;
  return PALE_LIGHT.day + (1 - PALE_LIGHT.day) * night;
};

const createBladeKeeper = (): { follow: (frame: BladeFrame) => BladeNow | null; clear: () => void } => {
  const sparks = createSparks();
  let look: BladeLook | null = null;
  return {
    clear: () => { sparks.clear(); look = null; },
    follow: (frame) => {
      const { core, colors, world, time, wish } = frame, isGlowing = wish.level >= FIRST_GLOWING && wish.level <= LAST_GLOWING;
      const blade = isGlowing && core.isFresh && colors ? findBlade(core, colors) : null;
      look = blade?.look ?? look;
      const living = sparks.follow({ blade, world, time, wish });
      if (!look || (!blade && living.length === 0)) return null;
      return { blade, look, patch: blade ? patchOf(blade) : null, sparks: living, isCalm: wish.isCalm, power: darkness(frame) * (LEVEL_POWER.get(wish.level) ?? 1) };
    },
  };
};

export { createBladeKeeper };
