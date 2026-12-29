/* @layer shared-game @kind logic */
import type { SettingShares } from '../setting-field.type';

const WHOLE = 100;

type Part = readonly [part: string, share: number];

/** Splits `room` over the other parts as they stood, in whole percents. The rounding goes to the largest of them. */
const splitOf = (others: readonly Part[], room: number): SettingShares => {
  const held = others.reduce((sum, [, share]) => sum + share, 0);
  const split = others.map(([part, share]): Part =>
    [part, Math.floor(held === 0 ? room / others.length : (share / held) * room)]);
  const rest = room - split.reduce((sum, [, share]) => sum + share, 0);
  const largest = split.reduce<Part | undefined>((top, each) => (top === undefined || each[1] > top[1] ? each : top), undefined);
  return Object.fromEntries(split.map(([part, share]) => [part, part === largest?.[0] ? share + rest : share]));
};

/** Sets one share and lets the others give or take, so the whole stays 100. */
const balancedShares = (shares: SettingShares, changed: string, next: number): SettingShares => {
  const others = Object.entries(shares).filter(([part]) => part !== changed);
  const held = others.length === 0 ? WHOLE : Math.min(WHOLE, Math.max(0, next));
  const split = splitOf(others, WHOLE - held);
  return Object.fromEntries(Object.keys(shares).map((part) => [part, part === changed ? held : split[part] ?? 0]));
};

export { balancedShares };
