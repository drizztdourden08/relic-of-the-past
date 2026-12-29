/* @layer shared-together @kind constants */
import type { ProgressRule } from './progress.type';

const BLOCK_BYTES = 0x500;
const LIVE_ROOM = BLOCK_BYTES;
const NO_ROOM = 0xffff;
const BITS_PER_BYTE = 8;
const FIRST_DOOR_BIT = 4;
const VISITED_BITS = 0x0f;

const PLACE = {
  rooms: 0x000,
  overworld: 0x280,
  bow: 0x340,
  gloves: 0x354,
  sword: 0x359,
  shield: 0x35a,
  mail: 0x35b,
  bottles: 0x35c,
  heartPieces: 0x36b,
  heartCapacity: 0x36c,
  keys: 0x37c,
  progressFlags: 0x3c6,
  progressFlags3: 0x3c9,
  givers: 0x410,
  prizes: 0x417,
  ledger: 0x43f,
} as const;

const RULES: readonly ProgressRule[] = [
  { first: 0x000, last: 0x301, merge: 'either' },
  { first: 0x340, last: 0x342, merge: 'highest' },
  { first: 0x344, last: 0x34e, merge: 'highest' },
  { first: 0x350, last: 0x357, merge: 'highest' },
  { first: 0x359, last: 0x35b, merge: 'highest' },
  { first: 0x35c, last: 0x35c, merge: 'change' },
  { first: 0x364, last: 0x369, merge: 'either' },
  { first: 0x36b, last: 0x36b, merge: 'change' },
  { first: 0x370, last: 0x371, merge: 'change' },
  { first: 0x374, last: 0x374, merge: 'either' },
  { first: 0x379, last: 0x37a, merge: 'either' },
  { first: 0x37b, last: 0x37b, merge: 'highest' },
  { first: 0x37c, last: 0x38b, merge: 'change' },
  { first: 0x3c5, last: 0x3c5, merge: 'highest' },
  { first: 0x3c6, last: 0x3c6, merge: 'either' },
  { first: 0x3c7, last: 0x3c7, merge: 'highest' },
  { first: 0x3c9, last: 0x3c9, merge: 'either' },
  { first: 0x410, last: 0x412, merge: 'either' },
  { first: 0x413, last: 0x413, merge: 'change' },
  { first: 0x417, last: 0x418, merge: 'either' },
  { first: 0x41a, last: 0x41c, merge: 'highest' },
  { first: 0x420, last: 0x43e, merge: 'highest' },
  { first: 0x43f, last: 0x456, merge: 'either' },
  { first: 0x45d, last: 0x462, merge: 'highest' },
  { first: 0x463, last: 0x463, merge: 'either' },
  { first: 0x4fc, last: 0x4fd, merge: 'either' },
];

const PROGRESSIVE: readonly number[] = [PLACE.bow, PLACE.gloves, PLACE.sword, PLACE.shield, PLACE.mail];

const OWN_BITS: Readonly<Record<number, number>> = {
  [PLACE.overworld + 0x3b]: 0x20,
  [PLACE.overworld + 0x7b]: 0x20,
  [PLACE.rooms + 0x28 * 2 + 1]: 0x01,
  [PLACE.rooms + 0x10b * 2]: 0x80,
};

const HIGHEST_TIER: Readonly<Record<number, number>> = {
  [PLACE.bow]: 2,
  [PLACE.gloves]: 2,
  [PLACE.sword]: 4,
  [PLACE.shield]: 3,
  [PLACE.mail]: 2,
};

const HELD_BY_SMITHS = 0xff;
const START_CAUSE = 0xffff;
const DOOR_ROOMS = 0x140;
const HEART = 8;
const PIECES_PER_HEART = 4;
const BOTTLE_SLOTS = 4;
const EMPTY_BOTTLE = 2;
const MAX_STEP = 100;
const MAX_CHANGES = 0x500;
const MAX_CAUSES = 64;
const MAX_CAUSE = BLOCK_BYTES * BITS_PER_BYTE;
const MAX_BYTE = 0xff;
const HIGHEST_VALUES: readonly { first: number; last: number; most: number }[] = [
  { first: PLACE.bow, last: PLACE.mail, most: 4 },
  { first: 0x3c5, last: 0x3c5, most: 3 },
  { first: 0x3c7, last: 0x3c7, most: 8 },
];

export {
  BITS_PER_BYTE, BLOCK_BYTES, BOTTLE_SLOTS, DOOR_ROOMS, EMPTY_BOTTLE, FIRST_DOOR_BIT, HEART, HELD_BY_SMITHS, HIGHEST_TIER, HIGHEST_VALUES, LIVE_ROOM,
  MAX_BYTE, MAX_CAUSE, MAX_CAUSES, MAX_CHANGES, MAX_STEP, NO_ROOM, OWN_BITS, PIECES_PER_HEART, PLACE, PROGRESSIVE, RULES, START_CAUSE, VISITED_BITS,
};
