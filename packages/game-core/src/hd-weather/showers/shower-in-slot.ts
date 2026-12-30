/* @layer bridge-wasm @kind logic */
import { stormDice } from '../storm';
import { GLOOM, LEVEL_MORE, LONG, LONG_SHARE, SHORT, SLOTS, STORM, STORM_SHARE } from './showers.constants';
import type { Shower, ShowerChance } from './showers.type';

const kindOf = (dice: number): typeof SHORT | typeof LONG | typeof STORM => {
  if (dice < STORM_SHARE) return STORM;
  return dice < STORM_SHARE + LONG_SHARE ? LONG : SHORT;
};

const showerInSlot = (number: number, chance: Exclude<ShowerChance, 'off'>): Shower | null => {
  const { length, share } = SLOTS[chance];
  if (stormDice(number, 11) >= share) return null;
  const { least, more, level, dryMs, poolMs, boltShare } = kindOf(stormDice(number, 12));
  const lasts = least + more * stormDice(number, 13);
  const start = number * length + GLOOM.before + (length - lasts - GLOOM.before) * stormDice(number, 14);
  return { number, start, end: start + lasts, level: Math.min(1, level + LEVEL_MORE * stormDice(number, 15)), dryMs, poolMs, boltShare };
};

export { showerInSlot };
