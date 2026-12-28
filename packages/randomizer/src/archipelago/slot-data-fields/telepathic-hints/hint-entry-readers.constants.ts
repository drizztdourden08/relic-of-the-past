/* @layer shared-game @kind constants */
import { FILLER_LINE_COUNT } from '../../../world/telepathic-hints';
import { foreignThingOf } from './foreign-thing-of';
import { knownPairOf } from './known-pair-of';
import type { LocationKey } from '../../../world/location-key';
import type { HintForeignPair } from '../../../world/telepathic-hints';
import type { HintEntryReader } from './hint-entry.type';

const placeOf: HintEntryReader = (raw) => {
  const { location } = raw;
  if (typeof location !== 'string') return undefined;
  const foreign = foreignThingOf(raw);
  const place = { kind: 'place', location: location as LocationKey } as const;
  return foreign === undefined ? place : { ...place, foreign };
};

const pairOf: HintEntryReader = (raw) => {
  const locations = knownPairOf(raw.locations);
  if (locations === undefined) return undefined;
  const items: readonly unknown[] = Array.isArray(raw.items) ? raw.items : [];
  const foreign: HintForeignPair = [foreignThingOf(items[0]), foreignThingOf(items[1])];
  const pair = { kind: 'pair', locations } as const;
  return foreign.every((thing) => thing === undefined) ? pair : { ...pair, foreign };
};

const itemOf: HintEntryReader = (raw) => {
  const { key, item, location, player } = raw;
  if (typeof key === 'string') return { kind: 'item', location: key as LocationKey };
  if (typeof item !== 'string' || typeof location !== 'string') return undefined;
  const far = { kind: 'far', item, place: location } as const;
  return typeof player === 'string' ? { ...far, player } : far;
};

const fillerOf: HintEntryReader = ({ line }) =>
  (typeof line === 'number' && Number.isInteger(line) && line >= 0 && line < FILLER_LINE_COUNT
    ? { kind: 'filler', line }
    : undefined);

const signOf: HintEntryReader = ({ mode }) => (mode === 'on' || mode === 'full' ? { kind: 'sign', mode } : undefined);

const HINT_ENTRY_READERS: Readonly<Record<string, HintEntryReader | undefined>> = {
  place: placeOf,
  pair: pairOf,
  item: itemOf,
  filler: fillerOf,
  sign: signOf,
};

export { HINT_ENTRY_READERS };
