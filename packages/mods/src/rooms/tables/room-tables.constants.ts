/* @layer packages @kind constants */
const ROOM_TABLES = [
  'kDungeonRoom', 'kDungeonRoomOffs', 'kDungeonRoomDoorOffs', 'kDungeonRoomHeaders', 'kDungeonRoomHeadersOffs', 'kDungeonRoomChests',
  'kDungeonPitsHurtPlayer', 'kDungeonSecrets', 'kDungeonSprites', 'kDungeonSpriteOffs', 'kOverworld_Entrance_Id',
] as const;

const ENTRANCE_TABLES = [
  'kEntranceData_rooms', 'kEntranceData_relativeCoords', 'kEntranceData_scrollX', 'kEntranceData_scrollY', 'kEntranceData_playerX',
  'kEntranceData_playerY', 'kEntranceData_cameraX', 'kEntranceData_cameraY', 'kEntranceData_blockset', 'kEntranceData_floor', 'kEntranceData_palace',
  'kEntranceData_doorwayOrientation', 'kEntranceData_startingBg', 'kEntranceData_quadrant1', 'kEntranceData_quadrant2', 'kEntranceData_doorSettings',
  'kEntranceData_musicTrack',
] as const;

const HEADER = { bytes: 14, look: 0, darkBit: 1, pictures: 3, firstTag: 5, secondTag: 6 } as const;
const END_OF_PEOPLE = 0xff;
const PERSON_BYTES = 3;
const FIRST_HELPER_COLUMN = 0xe0;
const LAMP_CONES = { object: 0xfaa, at: [10, 5], list: 1 } as const;
const CHEST = { small: 0xf99, big: 0xfb1, bytes: 3, bigBit: 0x8000 } as const;
const NO_PALACE = 0xff;
const PEOPLE_BELOW = 0x80;
const ROOM_PIXELS = 512;
const ROOMS_IN_A_ROW = 16;
const COORDINATES_DOWN = 4;

const POTS: ReadonlySet<number> = new Set([0x96, 0xbc, 0xbd, 0xf96, 0xfab, 0xfac, 0xfaf, 0xfb0, 0xfc7, 0x120]);
const WAYS_OUT: ReadonlySet<number> = new Set([10, 12, 14, 16, 18, 42]);

export {
  CHEST, COORDINATES_DOWN, END_OF_PEOPLE, ENTRANCE_TABLES, FIRST_HELPER_COLUMN, HEADER, LAMP_CONES, NO_PALACE, PEOPLE_BELOW, PERSON_BYTES, POTS, ROOM_PIXELS, ROOM_TABLES, ROOMS_IN_A_ROW, WAYS_OUT,
};
