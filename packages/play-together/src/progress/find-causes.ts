/* @layer shared-together @kind logic */
import { liveCauses } from './live-causes';
import { mergeOf } from './merge-of';
import { BITS_PER_BYTE, BLOCK_BYTES, DOOR_ROOMS, FIRST_DOOR_BIT, PLACE, VISITED_BITS } from './progress.constants';
import type { ProgressGame, ShareChoices } from './progress.type';

const twinCause = (at: number, bit: number, game: ProgressGame): number[] => {
  const isDoor = at < DOOR_ROOMS * 2 && at % 2 === 1 && bit >= FIRST_DOOR_BIT;
  const twin = isDoor ? game.doorTwin((at - 1) / 2, BITS_PER_BYTE - 1 - bit) : null;
  if (twin === null) return [];
  return [(Math.floor(twin / 16) * 2 + 1) * BITS_PER_BYTE + BITS_PER_BYTE - 1 - (twin % 16)];
};

const addedBits = (before: Uint8Array, now: Uint8Array, at: number): number => {
  const isRoomLow = at < PLACE.overworld && at % 2 === 0;
  return (now[at] ?? 0) & ~(before[at] ?? 0) & (isRoomLow ? ~VISITED_BITS : 0xff);
};

const findCauses = (before: Uint8Array, now: Uint8Array, game: ProgressGame, choices: ShareChoices): number[] => {
  const kept = Array.from({ length: BLOCK_BYTES }, (_, at) => ({ at, bits: addedBits(before, now, at) }))
    .filter(({ at, bits }) => bits !== 0 && mergeOf(at, choices) === 'either');
  const causes = [...kept, ...liveCauses(before, now)].flatMap(({ at, bits }) =>
    Array.from({ length: BITS_PER_BYTE }, (_, bit) => bit)
      .filter((bit) => (bits & (1 << bit)) !== 0)
      .flatMap((bit) => [at * BITS_PER_BYTE + bit, ...twinCause(at, bit, game)]));
  return [...new Set(causes)];
};

export { findCauses };
