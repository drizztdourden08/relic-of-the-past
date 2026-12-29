/* @layer shared-asset-extraction @kind constants */
import { EAST_DOOR, LAMPS_BY_THE_CHEST, SHELL_PATCHES, WEST_DOOR } from './chamber-shell.constants';
import type { RoomPatch, SideChamber } from './second-cartridge-chambers.type';

const CORRIDOR_ROOM = 0x88;

const MAP_CHAMBER_ROOM = 0x87;

const COMPASS_CHAMBER_ROOM = 0x89;

const MAP_ITEM = 0x33;

const COMPASS_ITEM = 0x25;

const STALFOS = 0xa7;

const HEART = 0x0b;

const SMALL_MAGIC = 0x0c;

const SIDE_CHAMBERS: readonly SideChamber[] = [
  {
    id: MAP_CHAMBER_ROOM,
    origin: { x: 34, y: 20 },
    header: [0x01, 0x0f, 0x15, 0x31, 0, 0x32, 0, 0, 0, 0, 0, 0, 0, CORRIDOR_ROOM],
    patches: [...SHELL_PATCHES, ...LAMPS_BY_THE_CHEST, { ...EAST_DOOR, to: { x: 25, y: 11 } }],
    entities: [{ type: STALFOS, x: 6, y: 12 }, { type: STALFOS, x: 14, y: 16 }],
    pots: [
      { type: HEART, x: 4, y: 4 }, { type: HEART, x: 22, y: 4 },
      { type: HEART, x: 4, y: 20 }, { type: SMALL_MAGIC, x: 22, y: 20 },
    ],
    torches: [],
    chest: { x: 13, y: 7 },
    chestItem: MAP_ITEM,
    doors: [0x0073],
  },
  {
    id: COMPASS_CHAMBER_ROOM,
    origin: { x: 2, y: 20 },
    header: [0x01, 0x0f, 0x15, 0x31, 0, 0x3e, 0, 0, 0, 0, 0, 0, CORRIDOR_ROOM, 0],
    patches: [...SHELL_PATCHES, { ...WEST_DOOR, to: { x: 0, y: 11 } }],
    entities: [],
    pots: [{ type: SMALL_MAGIC, x: 22, y: 10 }, { type: SMALL_MAGIC, x: 22, y: 14 }],
    torches: [{ x: 6, y: 6 }, { x: 20, y: 6 }, { x: 6, y: 18 }, { x: 20, y: 18 }],
    chest: { x: 13, y: 7 },
    chestItem: COMPASS_ITEM,
    doors: [0x0012],
  },
];

const CORRIDOR_PATCHES: readonly RoomPatch[] = [
  { ...WEST_DOOR, to: { x: 17, y: 31 } },
  { ...EAST_DOOR, to: { x: 44, y: 31 } },
];

const WEST_TRAVEL_BYTE = 12;

const EAST_TRAVEL_BYTE = 13;

const CHAMBER_CAMERA_Y = 0x98;

export {
  CHAMBER_CAMERA_Y, COMPASS_CHAMBER_ROOM, CORRIDOR_PATCHES, CORRIDOR_ROOM, EAST_TRAVEL_BYTE, MAP_CHAMBER_ROOM, SIDE_CHAMBERS,
  WEST_TRAVEL_BYTE,
};
