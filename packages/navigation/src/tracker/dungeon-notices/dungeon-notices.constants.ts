/* @layer bridge-wasm @kind constants */
const PALACE_STEP = 2;
const FIRST_PALACE_BIT = 0x8000;
const FIRST_DOOR_BIT = 0x8000;
const KEY_DOOR_BITS = 0xf000;
const NO_LIVE_KEYS = 0xff;

const SAVE_BLOCK_BYTES = 0x500;

const RAM = {
  module: 0x10,
  submodule: 0x11,
  room: 0xa0,
  doorsOpened: 0x400,
  palace: 0x40c,
  smallKeys: 0xf36f,
} as const;

const DUNGEON_MODULE = 7;
const FIRST_PLAY_MODULE = 7;
const OVERWORLD_MODULES: ReadonlySet<number> = new Set([9, 11]);

export {
  DUNGEON_MODULE, FIRST_DOOR_BIT, FIRST_PALACE_BIT, FIRST_PLAY_MODULE, KEY_DOOR_BITS, NO_LIVE_KEYS, OVERWORLD_MODULES, PALACE_STEP, RAM,
  SAVE_BLOCK_BYTES,
};
