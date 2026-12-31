/* @layer shared-together @kind constants */
import type { ProgressRule } from './progress.type';

const READ_BYTES = 0x920;
const PLACES_END = 0xb00;
const NO_PLACE = 0xffff;
const BITS_PER_BYTE = 8;
const FIRST_DOOR_BIT = 4;
const VISITED_BITS = 0x0f;
const DOOR_ROOMS = 0x140;
const BANK_FIRST_ROOM = 0x200;

const LOADED = { room: 0x500, roomFlags: 0x502, area: 0x504, areaSecrets: 0x506 } as const;

const PLACE = {
  overworld: 0x280,
  bank: 0x600,
  bankFlags: 0x800,
  sword: 0x900,
  shield: 0x901,
  gloves: 0x902,
  mail: 0x903,
  bow: 0x904,
  ocarina: 0x905,
  shovel: 0x906,
  mushroom: 0x907,
  powder: 0x908,
  bombLimit: 0x909,
  arrowLimit: 0x90a,
  magicLimit: 0x90b,
  heartPieces: 0x90c,
  bottles: 0x90d,
  riddle: 0x90e,
  bombs: 0x90f,
  arrows: 0x910,
  rupees: 0x912,
  contents: 0x914,
  secrets: 0xa00,
} as const;

const RULES: readonly ProgressRule[] = [
  { first: 0x000, last: 0x301, merge: 'either', group: 'doors' },
  { first: 0x341, last: 0x342, merge: 'highest', group: 'items' },
  { first: 0x345, last: 0x34b, merge: 'highest', group: 'items' },
  { first: 0x34d, last: 0x34e, merge: 'highest', group: 'items' },
  { first: 0x350, last: 0x353, merge: 'highest', group: 'items' },
  { first: 0x355, last: 0x357, merge: 'highest', group: 'items' },
  { first: 0x364, last: 0x369, merge: 'either', group: 'items' },
  { first: 0x374, last: 0x374, merge: 'either', group: 'items' },
  { first: 0x379, last: 0x37a, merge: 'either', group: 'items' },
  { first: 0x37c, last: 0x38b, merge: 'change', group: 'keys' },
  { first: 0x3c5, last: 0x3c5, merge: 'highest', group: 'story', most: 3 },
  { first: 0x3c6, last: 0x3c6, merge: 'either', group: 'story' },
  { first: 0x3c7, last: 0x3c7, merge: 'highest', group: 'story', most: 8 },
  { first: 0x3c9, last: 0x3c9, merge: 'either', group: 'story' },
  { first: 0x410, last: 0x412, merge: 'either', group: 'doors' },
  { first: 0x413, last: 0x413, merge: 'steps', group: 'items' },
  { first: 0x417, last: 0x418, merge: 'either', group: 'doors' },
  { first: 0x41a, last: 0x41c, merge: 'highest', group: 'doors' },
  { first: 0x420, last: 0x43e, merge: 'highest', group: 'doors' },
  { first: 0x43f, last: 0x456, merge: 'either', group: 'story' },
  { first: 0x45d, last: 0x462, merge: 'highest', group: 'items', most: 4 },
  { first: 0x463, last: 0x463, merge: 'either', group: 'items' },
  { first: 0x4ea, last: 0x4ea, merge: 'either', group: 'items' },
  { first: 0x4fc, last: 0x4fc, merge: 'either', group: 'items' },
  { first: 0x4fd, last: 0x4fd, merge: 'either', group: 'doors' },
  { first: PLACE.bank, last: PLACE.bankFlags - 1, merge: 'either', group: 'doors' },
  { first: PLACE.bankFlags, last: PLACE.bankFlags, merge: 'either', group: 'story' },
  { first: PLACE.sword, last: PLACE.sword, merge: 'highest', group: 'items', most: 4 },
  { first: PLACE.shield, last: PLACE.shield, merge: 'highest', group: 'items', most: 3 },
  { first: PLACE.gloves, last: PLACE.ocarina, merge: 'highest', group: 'items', most: 2 },
  { first: PLACE.shovel, last: PLACE.shovel, merge: 'highest', group: 'items', most: 1 },
  { first: PLACE.mushroom, last: PLACE.mushroom, merge: 'latest', group: 'items', most: 1 },
  { first: PLACE.powder, last: PLACE.powder, merge: 'highest', group: 'items', most: 1 },
  { first: PLACE.bombLimit, last: PLACE.arrowLimit, merge: 'steps', group: 'items' },
  { first: PLACE.magicLimit, last: PLACE.magicLimit, merge: 'highest', group: 'items', most: 3 },
  { first: PLACE.heartPieces, last: PLACE.heartPieces, merge: 'change', group: 'hearts' },
  { first: PLACE.bottles, last: PLACE.bottles, merge: 'change', group: 'items', most: 4 },
  { first: PLACE.riddle, last: PLACE.riddle, merge: 'highest', group: 'story', most: 15 },
  { first: PLACE.bombs, last: PLACE.arrows, merge: 'change', group: 'purse' },
  { first: PLACE.rupees, last: PLACE.rupees, merge: 'change', group: 'purse', most: 9999 },
  { first: PLACE.contents, last: PLACE.contents + 3, merge: 'latest', group: 'items', most: 8 },
  { first: PLACE.secrets, last: PLACES_END - 1, merge: 'either', group: 'doors' },
];

const OWN_BITS: Readonly<Record<number, number>> = {
  [PLACE.overworld + 0x3b]: 0x20,
  [PLACE.overworld + 0x7b]: 0x20,
  [0x28 * 2 + 1]: 0x01,
  [0x10b * 2]: 0x80,
  [0x4ea]: 0xef,
  [PLACE.bankFlags]: 0xfe,
};

const SWORD_AWAY = 0xff;
const START_CAUSE = 0xffff;
const MAX_STEP = 100;
const MAX_CAUSES = 64;
const MAX_CAUSE = READ_BYTES * BITS_PER_BYTE;
const MAX_BYTE = 0xff;

export {
  BANK_FIRST_ROOM, BITS_PER_BYTE, DOOR_ROOMS, FIRST_DOOR_BIT, LOADED, MAX_BYTE, MAX_CAUSE, MAX_CAUSES, MAX_STEP, NO_PLACE, OWN_BITS, PLACE, PLACES_END,
  READ_BYTES, RULES, START_CAUSE, SWORD_AWAY, VISITED_BITS,
};
