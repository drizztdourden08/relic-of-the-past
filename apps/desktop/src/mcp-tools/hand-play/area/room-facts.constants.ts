/* @layer renderer-app @kind constants */
const ROOM_TAGS_RAM = 0xae;
const TAG_COUNT = 2;
const STATUE_SPRITE = 0x1c;
const SHELF_SPRITE = 0x73;
const PALACE_RAM = 0x40c;
const SMALL_KEYS_RAM = 0xf36f;
const BIG_KEYS_RAM = 0xf366;
const FIRST_PALACE_BIT = 0x8000;
const NO_KEYS = 0xff;
const SECRET_SWITCH = 0x88;
const SECRET_KEY = 0x08;
const SWITCH_KIND = 'floor-switch';
const COVERS: readonly string[] = ['pot', 'push-block', 'big-light-rock'];

export {
  BIG_KEYS_RAM, COVERS, FIRST_PALACE_BIT, NO_KEYS, PALACE_RAM, ROOM_TAGS_RAM, SECRET_KEY, SECRET_SWITCH, SHELF_SPRITE, SMALL_KEYS_RAM, STATUE_SPRITE, SWITCH_KIND, TAG_COUNT,
};
