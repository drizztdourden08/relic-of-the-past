/* @layer bridge-wasm @kind logic */
import { bellDice } from './bell-dice';
import { shareBelow } from './share-below';
import { DICE, HOURS_BACK, KEPT_SHARE, MOST_STRENGTH, SPREADS } from './wind-now.constants';

const strengthOfShare = (share: number): number => {
  const at = SPREADS.findIndex(({ until }) => share < until), part = SPREADS[at];
  if (!part) return MOST_STRENGTH;
  const start = SPREADS[at - 1]?.until ?? 0;
  return part.from + (share - start) / (part.until - start) * (part.to - part.from);
};

const strengthOfHour = (seed: number, hour: number): number => {
  const fresh = Math.sqrt(1 - KEPT_SHARE * KEPT_SHARE);
  let level = 0;
  for (let back = HOURS_BACK; back >= 0; back -= 1) level = level * KEPT_SHARE + bellDice(seed, hour - back, DICE.strength) * fresh;
  return strengthOfShare(shareBelow(level));
};

export { strengthOfHour };
