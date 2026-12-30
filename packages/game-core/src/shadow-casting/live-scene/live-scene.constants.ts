/* @layer bridge-wasm @kind constants */
import type { FrameClock } from '../renderer';
import type { RoomState } from './live-scene.type';

const LIT_MODULES: ReadonlySet<number> = new Set([0x09, 0x0b]);
const PAUSE_MODULE = 0x0e;
const FIRST_SCROLL_STEP = 1;
const TILES_READY_STEP = 4;
const LAST_SCROLL_STEP = 8;
const FADE_PER_MS = 1 / 260;
const LOOK_EVERY_FRAMES = 6;
const KEPT_PLACES = 3;
const LONGEST_STEP_MS = 100;
const AREA_GRID = 8;
const AREA_PX = 512;
const DARK_WORLD_BIT = 0x40;
const NO_AREA = -1;
const DUNGEON_MODULE = 0x07;
const ROOM_GRID = 16;
const LINK_KIND = 16;
const HAND_AHEAD_PX = 5;
const HAND_UP_PX = 7;
const EMPTY_ROOM: RoomState = {
  index: NO_AREA, words: null, scene: null, base: null, coming: null, hasCone: false, isCarried: false, sinceLook: 0, strength: 0, lastTime: 0,
};
const NOON: FrameClock = { hour: 12, night: 0 };
const FACING_WAYS = [[0, -1], [0, 1], [-1, 0], [1, 0]] as const;

export {
  AREA_GRID, AREA_PX, DARK_WORLD_BIT, DUNGEON_MODULE, EMPTY_ROOM, FACING_WAYS, FADE_PER_MS, FIRST_SCROLL_STEP, HAND_AHEAD_PX, HAND_UP_PX,
  KEPT_PLACES, LAST_SCROLL_STEP, LINK_KIND, LIT_MODULES, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, NOON, NO_AREA, PAUSE_MODULE, ROOM_GRID,
  TILES_READY_STEP,
};
