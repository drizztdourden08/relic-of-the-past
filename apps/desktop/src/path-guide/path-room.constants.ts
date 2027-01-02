/* @layer renderer-lib @kind constants */
const RAISED_PEG = 0x67;
const FLOOR_SWITCHES: ReadonlySet<number> = new Set([0x23, 0x24]);

const SWITCH_TAGS: ReadonlySet<number> = new Set([0x16, 0x17]);
const DOOR_TAGS: ReadonlySet<number> = new Set([...Array.from({ length: 0x17 }, (_tag, at) => at + 1), 0x26, 0x33]);

const ROOM_ROW = 64;
const ROOM_FLOOR = 0x1000;
const BODY_TILES: readonly number[] = [0, 1, ROOM_ROW, ROOM_ROW + 1];
const QUARTER_CELLS = 32;

export { BODY_TILES, DOOR_TAGS, FLOOR_SWITCHES, QUARTER_CELLS, RAISED_PEG, ROOM_FLOOR, ROOM_ROW, SWITCH_TAGS };
