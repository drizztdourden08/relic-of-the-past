/* @layer bridge-wasm @kind logic */
import { showerInSlot } from './shower-in-slot';
import { SLOTS, SLOTS_BACK } from './showers.constants';
import type { Shower, ShowerChance } from './showers.type';

const showersNear = (now: number, chance: ShowerChance): readonly Shower[] => {
  if (chance === 'off') return [];
  const slot = Math.floor(now / SLOTS[chance].length);
  return Array.from({ length: SLOTS_BACK + 2 }, (_, back) => showerInSlot(slot + 1 - back, chance)).filter((shower) => shower !== null);
};

export { showersNear };
