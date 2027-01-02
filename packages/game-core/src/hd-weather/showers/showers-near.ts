/* @layer bridge-wasm @kind logic */
import { showerInSlot } from './shower-in-slot';
import { SLOTS_BACK } from './showers.constants';
import type { Shower, ShowerStep } from './showers.type';
import { slotsOf } from './slots-of';

const showersNear = ({ now, chance, gapMs = 0 }: Omit<ShowerStep, 'passed'>): readonly Shower[] => {
  if (chance === 'off') return [];
  const slots = slotsOf(chance, gapMs), slot = Math.floor(now / slots.length);
  return Array.from({ length: SLOTS_BACK + 2 }, (_, back) => showerInSlot(slot + 1 - back, slots)).filter((shower) => shower !== null);
};

export { showersNear };
