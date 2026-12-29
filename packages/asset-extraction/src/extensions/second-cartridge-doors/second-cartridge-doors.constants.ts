/* @layer shared-asset-extraction @kind constants */
const DOOR_LIST_END = 0xffff;

const DUNGEON_ROOMS: ReadonlySet<number> = new Set([
  0x69, 0x78, 0x79, 0x88, 0x8a, 0x9a, 0xad, 0xbd, 0xcd, 0xdd, 0xe9, 0xec, 0xfc,
]);

const ROOM_GRID_STEP_BY_DIRECTION = [-16, 16, -1, 1] as const;

const LEAVES_DUNGEON_DOOR_TYPES: ReadonlySet<number> = new Set([6, 10, 12, 14, 16, 18]);

const DOOR_TYPE_SHIFT = 8;

const DOOR_DIRECTION_MASK = 3;

const SLOT_DOOR_TYPE = 0x3a;

const DOOR_PLACE_MASK = 0xff;

const DOOR_POSITION_SHIFT = 4;

const DOOR_POSITION_MASK = 0xf;

const FAR_HALF_FIRST_POSITION = 6;

const TOWARDS_ROOM_START_DIRECTIONS: ReadonlySet<number> = new Set([0, 2]);

export {
  DOOR_DIRECTION_MASK, DOOR_LIST_END, DOOR_PLACE_MASK, DOOR_POSITION_MASK, DOOR_POSITION_SHIFT, DOOR_TYPE_SHIFT, DUNGEON_ROOMS,
  FAR_HALF_FIRST_POSITION, LEAVES_DUNGEON_DOOR_TYPES, ROOM_GRID_STEP_BY_DIRECTION, SLOT_DOOR_TYPE,
  TOWARDS_ROOM_START_DIRECTIONS,
};
