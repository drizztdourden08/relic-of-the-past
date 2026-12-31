/* @layer bridge-wasm @kind logic */
import { bellDice } from './bell-dice';
import { KEEPS, LOOKBACK_HOURS, TURNS } from './wind-now.constants';

const shareBelow = (value: number): number => {
  const part = 1 / (1 + 0.2316419 * Math.abs(value)), height = 0.3989423 * Math.exp(-value * value / 2);
  const above = height * part * (0.3193815 + part * (-0.3565638 + part * (1.781478 + part * (-1.821256 + part * 1.330274))));
  return value > 0 ? 1 - above : above;
};

const strengthOfShare = (share: number): number => {
  if (share < 0.7) return share / 0.7 * 2.5;
  if (share < 0.9) return 2.5 + (share - 0.7) / 0.2 * 2;
  if (share < 0.98) return 4.5 + (share - 0.9) / 0.08 * 2;
  return 6.5 + (share - 0.98) / 0.02 * 3.5;
};

const strengthOfHour = (seed: number, hour: number): number => {
  let walk = 0;
  for (let back = LOOKBACK_HOURS; back >= 0; back -= 1) walk = walk * KEEPS + bellDice(seed, hour - back, TURNS.strength) * Math.sqrt(1 - KEEPS * KEEPS);
  return strengthOfShare(shareBelow(walk));
};

export { strengthOfHour };
