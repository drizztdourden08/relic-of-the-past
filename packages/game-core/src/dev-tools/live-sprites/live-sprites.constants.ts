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
  flags3: 0xe60,
  floor: 0xf20,
  timer: 0xb58,
  flags5: 0xbe0,
  bumpDamage: 0xcd2,
} as const;

const ALIVE_STATES: readonly number[] = [9, 10, 11];
const BUMP_DAMAGE_MASK = 0x0f;
const HARMFUL_FLAG5 = 0x10;
const IMMUNE_FLAG3 = 0x40;
const LOWER_FLOOR_BIT = 1;
const HIGH_BYTE_SHIFT = 8;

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
  ALIVE_STATES, BUMP_DAMAGE_MASK, DROP_KINDS, HARMFUL_FLAG5, HIGH_BYTE_SHIFT, IMMUNE_FLAG3, LOWER_FLOOR_BIT,
  SPRITE_RAM, SPRITE_SLOTS,
};
