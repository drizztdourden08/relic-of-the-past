/* @layer bridge-wasm @kind logic */
import { windowDice } from './window-dice';
import { DAY, HOUSE, NOON, STEADY, SWITCH_HOURS } from './windows.constants';
import type { WindowLight } from './windows.type';

const between = (hour: number, on: number, off: number, change: number): number =>
  Math.min(1, Math.max(0, Math.min((hour - on) / change, (off - hour) / change)));

const windowLevel = ({ habit, seed }: WindowLight, hour: number): number => {
  const evening = hour < NOON ? hour + DAY : hour;
  if (habit === 'steady') return between(evening, STEADY.on, DAY + STEADY.off + STEADY.change, STEADY.change);
  const isLate = windowDice(seed, 2) < HOUSE.lateShare, share = windowDice(seed, 3);
  const off = isLate ? HOUSE.late + HOUSE.lateSpread * share : DAY + HOUSE.off + HOUSE.offSpread * share;
  return between(evening, HOUSE.on + HOUSE.onSpread * windowDice(seed, 1), off, SWITCH_HOURS);
};

export { windowLevel };
