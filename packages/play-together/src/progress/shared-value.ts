/* @layer shared-together @kind logic */
import { BOTTLE_SLOTS, HEART, HELD_BY_SMITHS, OWN_BITS, PIECES_PER_HEART, PLACE } from './progress.constants';

const bowRank = (bow: number): number => Math.ceil(bow / 2);

const sharedValue = (block: Uint8Array, at: number): number | null => {
  const value = block[at] ?? 0;
  switch (at) {
    case PLACE.heartPieces:
      return Math.floor((block[PLACE.heartCapacity] ?? 0) / HEART) * PIECES_PER_HEART + (value & 3);
    case PLACE.bottles:
      return block.subarray(at, at + BOTTLE_SLOTS).filter((bottle) => bottle !== 0).length;
    case PLACE.bow:
      return bowRank(value);
    case PLACE.sword:
      return value === HELD_BY_SMITHS ? null : value;
    default:
      return value & ~(OWN_BITS[at] ?? 0);
  }
};

export { sharedValue };
