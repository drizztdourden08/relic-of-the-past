/* @layer shared-asset-extraction @kind constants */
import type { CellPosition, RoomPatch } from './second-cartridge-chambers.type';

const ALTAR_ROOM = 0xad;

const VOID_CELL: CellPosition = { x: 33, y: 3 };

const SHELL_PATCHES: readonly RoomPatch[] = [
  { room: ALTAR_ROOM, from: { x: 34, y: 4, width: 28, height: 26 }, to: { x: 0, y: 0 } },
  { room: ALTAR_ROOM, from: { x: 42, y: 10, width: 4, height: 4 }, to: { x: 12, y: 10 } },
  { room: ALTAR_ROOM, from: { x: 42, y: 10, width: 2, height: 2 }, to: { x: 22, y: 4 } },
  { room: ALTAR_ROOM, from: { x: 42, y: 26, width: 4, height: 4 }, to: { x: 12, y: 22 } },
  { room: ALTAR_ROOM, from: { x: 42, y: 10, width: 2, height: 4 }, to: { x: 6, y: 10 } },
  { room: ALTAR_ROOM, from: { x: 42, y: 10, width: 2, height: 4 }, to: { x: 20, y: 10 } },
];

const LAMPS_BY_THE_CHEST: readonly RoomPatch[] = [
  { room: ALTAR_ROOM, from: { x: 40, y: 14, width: 2, height: 4 }, to: { x: 8, y: 6 } },
  { room: ALTAR_ROOM, from: { x: 54, y: 14, width: 2, height: 4 }, to: { x: 18, y: 6 } },
];

const EAST_DOOR = { room: 0x78, from: { x: 59, y: 47, width: 3, height: 4 } };

const WEST_DOOR = { room: 0xfc, from: { x: 2, y: 47, width: 3, height: 4 } };

const POT = { room: 0xfc, from: { x: 25, y: 48, width: 2, height: 2 } };

export { ALTAR_ROOM, EAST_DOOR, LAMPS_BY_THE_CHEST, POT, SHELL_PATCHES, VOID_CELL, WEST_DOOR };
