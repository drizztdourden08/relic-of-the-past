/* @layer bridge-wasm @kind constants */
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
const STORY_HOUR = 12;
const RAIN_LIFT = 0.75;
const NO_AREA = -1;
const DUNGEON_MODULE = 0x07;
const ROOM_GRID = 16;
const PLAYED_MODULES: ReadonlySet<number> = new Set([0x07, 0x09, 0x0b]);
const EMPTY_ROOM: RoomState = {
  index: NO_AREA, words: null, scene: null, base: null, coming: null, isDark: false, sinceLook: 0, flames: 0, strength: 0, lastTime: 0,
};

const CLOUDED = { sun: 0.9, spread: 0.2, color: '#9aa6b4', tint: 0.6, saturation: 0.82 } as const;

export {
  AREA_GRID, AREA_PX, CLOUDED, DARK_WORLD_BIT, DUNGEON_MODULE, EMPTY_ROOM, FADE_PER_MS, FIRST_SCROLL_STEP,
  KEPT_PLACES, LAST_SCROLL_STEP, LIT_MODULES, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE, PLAYED_MODULES, RAIN_LIFT, ROOM_GRID, STORY_HOUR,
  TILES_READY_STEP,
};
