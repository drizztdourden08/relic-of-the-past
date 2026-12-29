/* @layer shared-together @kind logic */
import { FOUND_BITS, FOUND_BOTTLE, FOUND_HEART, FOUND_KEY, FOUND_LEVELS } from './found-items.constants';
import { BITS_PER_BYTE, PLACE, START_CAUSE } from './progress.constants';
import type { ProgressEvent, ProgressRecord } from './progress.type';

const levelAt = (at: number, record: ProgressRecord): number => Math.max(record.merged(at), record.total(at), record.latest(at) ?? 0);

const levelItems = (at: number, from: number, to: number): number[] =>
  FOUND_LEVELS.filter((entry) => entry.at === at).flatMap(({ items }) => items.slice(from, to).slice(-1)).filter((item) => item !== null);

const bitItems = (at: number, from: number, to: number): number[] => {
  const found = FOUND_BITS.find(({ first, last }) => at >= first && at <= last);
  if (found === undefined) return [];
  return Array.from({ length: BITS_PER_BYTE }, (_, bit) => bit)
    .filter((bit) => (to & ~from & (1 << bit)) !== 0)
    .flatMap((bit) => found.items[bit] ?? found.items[0] ?? []);
};

const heartItems = (gained: number): number[] =>
  Array.from({ length: gained % FOUND_HEART.pieces }, () => FOUND_HEART.piece)
    .concat(Array.from({ length: Math.floor(gained / FOUND_HEART.pieces) }, () => FOUND_HEART.container));

const countedItems = (at: number, gained: number): number[] => {
  if (gained <= 0) return [];
  if (at === PLACE.heartPieces) return heartItems(gained);
  if (at === PLACE.bottles) return Array.from({ length: gained }, () => FOUND_BOTTLE);
  return at >= FOUND_KEY.first && at <= FOUND_KEY.last ? Array.from({ length: gained }, () => FOUND_KEY.item) : [];
};

const foundItems = ({ changes }: ProgressEvent, before: ProgressRecord, after: ProgressRecord): number[] =>
  changes.filter(({ causes }) => !causes.includes(START_CAUSE)).flatMap(({ at }) => {
    const [from, to] = [levelAt(at, before), levelAt(at, after)];
    return [...levelItems(at, from, to), ...bitItems(at, from, to), ...countedItems(at, to - from)];
  });

export { foundItems };
