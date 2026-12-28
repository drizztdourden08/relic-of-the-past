/* @layer bridge-wasm @kind constants */
const SPRITE_SLOTS = 16;

const SPRITE_RAM = {
  yLow: 0xd00,
  xLow: 0xd10,
  yHigh: 0xd20,
  xHigh: 0xd30,
  state: 0xdd0,
  type: 0xe20,
  health: 0xe50,
  subtype: 0xe80,
  flags3: 0xe60,
  floor: 0xf20,
  height: 0xf70,
  timer: 0xb58,
  dieDelay: 0xdf0,
  givenDamage: 0xce2,
  flags5: 0xbe0,
  bumpDamage: 0xcd2,
} as const;

const PLACED_SPRITES = { table: 0x1df80, length: 0x1000, overlordMin: 0xf4, started: 0x1ef80, startedLength: 0x200 } as const;

const WALLMASTER = 0x90;
const DYING_STATE = 6;
const DYING_FRAMES = 16;

const ALIVE_STATES: readonly number[] = [9, 10, 11];
const BUMP_DAMAGE_MASK = 0x0f;
const HARMFUL_FLAG5 = 0x10;
const IMMUNE_FLAG3 = 0x40;
const LOWER_FLOOR_BIT = 1;
const HIGH_BYTE_SHIFT = 8;
const SIGN_SHIFT = 24;

const BOSS_SPRITE_TYPES: readonly number[] = [
  0x09, 0x53, 0x54, 0x7a, 0x88, 0x8c, 0x8d, 0x92, 0xa2, 0xa3, 0xa4, 0xbd, 0xbe, 0xc1, 0xcb, 0xcc, 0xcd, 0xce, 0xd6, 0xd7,
];

const DROP_KINDS: Readonly<Record<number, string>> = {
  0xd8: 'heart',
  0xd9: 'rupee-green',
  0xda: 'rupee-blue',
  0xdb: 'rupee-red',
  0xdc: 'bomb-1',
  0xdd: 'bomb-4',
  0xde: 'bomb-8',
  0xdf: 'magic-small',
  0xe0: 'magic-large',
  0xe1: 'arrows-5',
  0xe2: 'arrows-10',
  0xe3: 'fairy',
  0xe4: 'small-key',
  0xe5: 'big-key',
  0xea: 'heart-container',
  0xeb: 'heart-piece',
};

export {
  ALIVE_STATES, BOSS_SPRITE_TYPES, BUMP_DAMAGE_MASK, DROP_KINDS, DYING_FRAMES, DYING_STATE, HARMFUL_FLAG5, HIGH_BYTE_SHIFT, IMMUNE_FLAG3,
  LOWER_FLOOR_BIT, PLACED_SPRITES, SIGN_SHIFT, SPRITE_RAM, SPRITE_SLOTS, WALLMASTER,
};
