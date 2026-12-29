/* @layer bridge-wasm @kind constants */
const SAVE_AT = {
  areaBits: 0x280, rupees: 0x360, bigKeys: 0x366, keysInHand: 0x36f, keysOf: 0x37c, stage: 0x3c5, follower: 0x3cc,
} as const;

const ROOMS = 0x128;
const AREAS = 0x82;
const DOORS_KEPT = 4;
const FIRST_DOOR_BIT = 0x80;
const PALACE_IDS: readonly number[] = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26];
const FIRST_KEY_BIT = 0x8000;
const NO_KEYS = 0xff;
const CASTLE_PALACES: readonly number[] = [0, 2];

export { AREAS, CASTLE_PALACES, DOORS_KEPT, FIRST_DOOR_BIT, FIRST_KEY_BIT, NO_KEYS, PALACE_IDS, ROOMS, SAVE_AT };
