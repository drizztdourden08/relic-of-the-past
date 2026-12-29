/* @layer bridge-wasm @kind constants */
import type { DungeonId } from '@rotp/game-data';
import type { AreaBits, FieldValue, RoomBits } from './open-world.type';

const LAST_PALACE: DungeonId = 'dungeon-013';

const ROOM_COUNT = 0x128;
const OPEN_ROOM_BITS = 0xf7f0;
const ROOMS_LEFT_SHUT: readonly RoomBits[] = [{ room: 0x97, bits: 0x100 }];

const WAY_OPEN = 0x20;
const WALL_OPEN = 0x02;
const TAKEN = 0x40;

const OPEN_AREAS: readonly AreaBits[] = [
  {
    bits: WAY_OPEN,
    areas: [
      0x02, 0x07, 0x13, 0x14, 0x18, 0x1b, 0x2b, 0x30, 0x37, 0x3a, 0x3b, 0x40, 0x43, 0x45, 0x47, 0x58, 0x5b, 0x5e, 0x62, 0x6b, 0x70, 0x77, 0x7b,
    ],
  },
  {
    bits: WALL_OPEN,
    areas: [
      0x18, 0x19, 0x20, 0x21, 0x34, 0x35, 0x36, 0x37, 0x3d, 0x3e, 0x58, 0x59, 0x5b, 0x5c, 0x60, 0x61, 0x63, 0x64, 0x74, 0x77,
    ],
  },
  { bits: TAKEN, areas: [0x1b, 0x80] },
];

const STORY_FLAGS = 0x37;

const OPEN_FIELDS: readonly FieldValue[] = [
  ['progress.story', 2],
  ['progress.story-flags', STORY_FLAGS],
  ['progress.start-point', 0],
  ['world.dark', 0],
  ['world.follower', 0],
  ['item.flute', 3],
  ['counter.health', 0xa0],
  ['counter.magic', 0x80],
  ['counter.magic-use', 2],
];

export { LAST_PALACE, OPEN_AREAS, OPEN_FIELDS, OPEN_ROOM_BITS, ROOMS_LEFT_SHUT, ROOM_COUNT };
