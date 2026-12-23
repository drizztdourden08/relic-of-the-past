/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import type { BitOwners, FlagRow, FlagSource } from '../FlagsTab.type';
import { spotOfCheck } from './spot-of-check';

const state: { owners: BitOwners | null } = { owners: null };

const lineKey = (source: FlagSource, index: number): string => `${source}:${index}`;

const oneBit = (mask: number): boolean => mask > 0 && (mask & (mask - 1)) === 0;

const build = (): BitOwners => {
  const owners: BitOwners = new Map();
  all('check').forEach((check) => {
    const spot = spotOfCheck(check.gameId);
    if (spot === null || !oneBit(spot.mask)) return;
    const key = lineKey(spot.source, spot.index);
    const line = owners.get(key) ?? new Map<number, CheckRecord>();
    if (!line.has(spot.mask)) line.set(spot.mask, check);
    owners.set(key, line);
  });
  return owners;
};

const NO_OWNERS: ReadonlyMap<number, CheckRecord> = new Map();

/** The records that own a bit of a line, by mask. A record whose mask spans several bits owns none of them. */
const bitOwners = ({ source, index }: Pick<FlagRow, 'source' | 'index'>): ReadonlyMap<number, CheckRecord> => {
  state.owners ??= build();
  return state.owners.get(lineKey(source, index)) ?? NO_OWNERS;
};

export { bitOwners };
