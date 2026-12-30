/* @layer bridge-wasm @kind constants */
import type { SeenKind } from '@rotp/game-data';
import { SRM_MAP_SCREENS_COUNT, SRM_MAP_SEEN_COUNT } from '../../save-file/hook-save-bytes';

const NO_ROOM = 0xffff;

const ROOM_COUNT = 0x128;

const PALACE_FIRST_ROOM = 0x200;

const PALACE_ROOM_COUNT = 0x100;

const FIRST_SPECIAL_AREA = 0x80;

const SPECIAL_AREAS = [0x80, 0x81, 0x82, 0x88, 0x89, 0x8a] as const;

const AREA_COUNT = 0x90;

const ROOMS_AT = 10;
const AREA_FLAGS_AT = ROOMS_AT + (ROOM_COUNT + PALACE_ROOM_COUNT) * 2;
const SCREENS_AT = AREA_FLAGS_AT + AREA_COUNT;

const MAP_MEMORY_AT = {
  room: 0, palace: 2, area: 3, maps: 4, compasses: 6, bigKeys: 8,
  rooms: ROOMS_AT, areaFlags: AREA_FLAGS_AT, screens: SCREENS_AT, seen: SCREENS_AT + SRM_MAP_SCREENS_COUNT,
} as const;

const SEEN_KINDS: readonly SeenKind[] = ['chest', 'floor', 'light', 'place'];

const SEEN_STRIDE = 3;

const MAP_MEMORY_BYTES = MAP_MEMORY_AT.seen + 1 + SRM_MAP_SEEN_COUNT * 8 * SEEN_STRIDE;

const LIVE_PIT_BYTES = 512;

const ROW_CELLS = 64;

const FIRST_DUNGEON_BIT = 0x8000;

export {
  AREA_COUNT, FIRST_DUNGEON_BIT, FIRST_SPECIAL_AREA, LIVE_PIT_BYTES, MAP_MEMORY_AT, MAP_MEMORY_BYTES, NO_ROOM, PALACE_FIRST_ROOM, PALACE_ROOM_COUNT,
  ROOM_COUNT, ROW_CELLS, SEEN_KINDS, SEEN_STRIDE, SPECIAL_AREAS,
};
