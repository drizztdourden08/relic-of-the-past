/* @layer bridge-wasm @kind logic */
import { findBlade } from './blade-finding';
import { patchOf } from './blade-pass/patch-of';
import { createSparks } from './blade-sparks';
import type { BladeFrame } from './create-blade-keeper.type';
import { FIRST_GLOWING, LAST_GLOWING, LEVEL_POWER, PALE_LIGHT } from './sword-glow.constants';
import type { Blade, BladeLook, BladeNow } from './sword-glow.type';

const darkness = ({ core: { room }, night }: BladeFrame): number => {
  if (room) return room.isDark ? 1 : PALE_LIGHT.litRoom;
  return PALE_LIGHT.day + (1 - PALE_LIGHT.day) * night;
};

const bladeOf = ({ core, colors, wish: { level } }: BladeFrame): Blade | null => {
  const isGlowing = level >= FIRST_GLOWING && level <= LAST_GLOWING;
  return isGlowing && core.isFresh && colors ? findBlade(core, colors) : null;
};

const createBladeKeeper = (): { follow: (frame: BladeFrame) => BladeNow | null; clear: () => void } => {
  const sparks = createSparks();
  let look: BladeLook | null = null;
  return {
    clear: () => { sparks.clear(); look = null; },
    follow: (frame) => {
      const { world, time, wish } = frame, blade = bladeOf(frame);
      look = blade?.look ?? look;
      const living = sparks.follow({ blade, world, time, wish });
      if (!look || (!blade && living.length === 0)) return null;
      return { blade, look, patch: blade ? patchOf(blade) : null, sparks: living, isCalm: wish.isCalm, power: darkness(frame) * (LEVEL_POWER.get(wish.level) ?? 1) };
    },
  };
};

export { createBladeKeeper };
