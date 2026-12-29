/* @layer shared-together @kind logic */
import { BLOCK_BYTES, DOOR_ROOMS, PLACE } from './progress.constants';
import type { ProgressGame, ShareChoices } from './progress.type';
import { mergeOf } from './merge-of';

const BITS = 8;
const FIRST_DOOR_BIT = 4;
const VISITED = 0x0f;

const twinCause = (at: number, bit: number, game: ProgressGame): number[] => {
  const isDoor = at < DOOR_ROOMS * 2 && at % 2 === 1 && bit >= FIRST_DOOR_BIT;
  const twin = isDoor ? game.doorTwin((at - 1) / 2, BITS - 1 - bit) : null;
  if (twin === null) return [];
  return [(Math.floor(twin / 16) * 2 + 1) * BITS + BITS - 1 - (twin % 16)];
};

const findCauses = (before: Uint8Array, now: Uint8Array, game: ProgressGame, choices: ShareChoices): number[] => {
  const causes: number[] = [];
  for (let at = 0; at < BLOCK_BYTES; at += 1) {
    const isRoomLow = at < PLACE.overworld && at % 2 === 0;
    const added = (now[at] ?? 0) & ~(before[at] ?? 0) & (isRoomLow ? ~VISITED : 0xff);
    if (added === 0 || mergeOf(at, choices) !== 'either') continue;
    for (let bit = 0; bit < BITS; bit += 1) {
      if ((added & (1 << bit)) !== 0) causes.push(at * BITS + bit, ...twinCause(at, bit, game));
    }
  }
  return causes;
};

export { findCauses };
