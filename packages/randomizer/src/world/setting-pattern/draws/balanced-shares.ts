/* @layer shared-game @kind logic */
import { WHOLE } from './balanced-shares.constants';
import type { SettingShares } from '../setting-field.type';
import type { SharePart } from './balanced-shares.type';

const splitOf = (others: readonly SharePart[], room: number): SettingShares => {
  const held = others.reduce((sum, [, share]) => sum + share, 0);
  const split = others.map(([part, share]): SharePart =>
    [part, Math.floor(held === 0 ? room / others.length : (share / held) * room)]);
  const rest = room - split.reduce((sum, [, share]) => sum + share, 0);
  const largest = split.reduce<SharePart | undefined>((top, each) => (top === undefined || each[1] > top[1] ? each : top), undefined);
  return Object.fromEntries(split.map(([part, share]) => [part, part === largest?.[0] ? share + rest : share]));
};

const balancedShares = (shares: SettingShares, changed: string, next: number): SettingShares => {
  const others = Object.entries(shares).filter(([part]) => part !== changed);
  const held = others.length === 0 ? WHOLE : Math.min(WHOLE, Math.max(0, next));
  const split = splitOf(others, WHOLE - held);
  return Object.fromEntries(Object.keys(shares).map((part) => [part, part === changed ? held : split[part] ?? 0]));
};

export { balancedShares };
