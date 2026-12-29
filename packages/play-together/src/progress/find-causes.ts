/* @layer shared-together @kind logic */
import { FLAG_PLACES } from './flag-places.constants';
import { liveCauses } from './live-causes';
import { placeOfRoom } from './place-of-room';
import { BITS_PER_BYTE, FIRST_DOOR_BIT, PLACE, VISITED_BITS } from './progress.constants';
import type { ProgressGame } from './progress.type';
import { roomAt } from './room-at';

const twinCause = (at: number, bit: number, game: ProgressGame): number[] => {
  const room = at % 2 === 1 && bit >= FIRST_DOOR_BIT ? roomAt(at) : null;
  const twin = room === null ? null : game.doorTwin(room, BITS_PER_BYTE - 1 - bit);
  if (twin === null) return [];
  return [(placeOfRoom(Math.floor(twin / 16)) + 1) * BITS_PER_BYTE + BITS_PER_BYTE - 1 - (twin % 16)];
};

const addedBits = (before: Uint8Array, now: Uint8Array, at: number): number => {
  const isRoomLow = at % 2 === 0 && at !== PLACE.bankFlags && roomAt(at) !== null;
  return (now[at] ?? 0) & ~(before[at] ?? 0) & (isRoomLow ? ~VISITED_BITS : 0xff);
};

const findCauses = (before: Uint8Array, now: Uint8Array, game: ProgressGame): number[] => {
  const kept = FLAG_PLACES.map((at) => ({ at, bits: addedBits(before, now, at) })).filter(({ bits }) => bits !== 0);
  const causes = [...kept, ...liveCauses(before, now)].flatMap(({ at, bits }) =>
    Array.from({ length: BITS_PER_BYTE }, (_, bit) => bit)
      .filter((bit) => (bits & (1 << bit)) !== 0)
      .flatMap((bit) => [at * BITS_PER_BYTE + bit, ...twinCause(at, bit, game)]));
  return [...new Set(causes)];
};

export { findCauses };
