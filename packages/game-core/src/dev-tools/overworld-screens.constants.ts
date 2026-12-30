/* @layer bridge-wasm @kind constants */
import type { SpecialArea } from './overworld-screens.type';

const SCREEN_SHIFT = 9;
const SCREEN_MASK = 7;
const SCREEN_ROW_SHIFT = 3;
const SCREEN_PX = 512;
const WORLD_BITS = 0xc0;
const DARK_WORLD_BIT = 0x40;
const LIGHT_SCREEN_MASK = 0x3f;
const ROOM_COL_MASK = 0xf;
const ROOM_ROW_SHIFT = 4;

const SPECIAL_SCREEN_MIN = 0x80;
const ROOM_INDEX_RAM = 0xa0;
const ENTRANCE_RAM = 0x10e;
const ROOM_EXIT_RAM = { area: 0xc140, x: 0xc14a, y: 0xc148 } as const;
const SPECIAL_EXIT_RAM = { area: 0xc10c, x: 0xc10a, y: 0xc108 } as const;
const NOT_MOVED = -1;
const ENTRANCE_MATCH = 4;
const OUTDOOR_MATCH = 2;
const AREA_MATCH = 1;

const RAW_RANGE = 'is out of range: overworld:<index> is 0x00 to 0x7f, 0x80 to 0x82, 0x88 to 0x8a, or a special area by its '
  + 'room (0x180, 0x181, 0x182, 0x189)';

const SPECIAL_AREAS: readonly SpecialArea[] = [
  { room: 0x180, screens: [0x80], record: 0x80, quarter: 0x80, entry: 0x00 },
  { room: 0x181, screens: [0x80], record: null, quarter: 0x80, entry: 0x2d },
  { room: 0x182, screens: [0x81, 0x82, 0x89, 0x8a], record: 0x81, quarter: null, entry: 0x0f },
  { room: 0x189, screens: [0x88], record: null, quarter: null, entry: 0x81 },
];

const CHECK_AREAS: Readonly<Partial<Record<string, number>>> = {
  'check-007': 0x18,
  'check-010': 0x3a,
  'check-042': 0x181,
  'check-070': 0x03,
  'check-077': 0x4f,
  'check-078': 0x6a,
  'check-080': 0x30,
};

const SETTLE_SEEDS = [
  { x: 256, y: 256 }, { x: 256, y: 384 }, { x: 384, y: 256 }, { x: 128, y: 256 }, { x: 256, y: 128 },
  { x: 384, y: 384 }, { x: 128, y: 384 }, { x: 384, y: 128 }, { x: 128, y: 128 },
  { x: 256, y: 464 }, { x: 464, y: 256 }, { x: 48, y: 256 }, { x: 256, y: 48 },
] as const;

export {
  AREA_MATCH, CHECK_AREAS, DARK_WORLD_BIT, ENTRANCE_MATCH, ENTRANCE_RAM, LIGHT_SCREEN_MASK, NOT_MOVED,
  OUTDOOR_MATCH, RAW_RANGE, ROOM_COL_MASK, ROOM_EXIT_RAM, ROOM_INDEX_RAM, ROOM_ROW_SHIFT, SCREEN_MASK, SCREEN_PX, SCREEN_ROW_SHIFT, SCREEN_SHIFT,
  SETTLE_SEEDS, SPECIAL_AREAS, SPECIAL_EXIT_RAM, SPECIAL_SCREEN_MIN, WORLD_BITS,
};
