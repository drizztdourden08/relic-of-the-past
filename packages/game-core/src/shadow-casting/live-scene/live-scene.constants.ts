/* @layer bridge-wasm @kind constants */
import type { RoomBase } from '../../shadow-casting-types';
import type { RoomDay } from '../renderer/renderer.type';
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

const NO_ROOM_BASE: RoomBase = { day: '#ffffff', dayStrength: 0.62, night: '#ffffff', nightStrength: 0.62, nightAlone: 0.62, corners: 0.8, lampsByDay: 1, lamps: 1, windows: 1 };
const HOUR_STEPS = 10;
const NOON = 12.4;
const HALF_DAY = 6.4;
const FULL_SUN = 0.84;
const NO_DAY: RoomDay = { lean: 0, steep: 1, soft: 0, sun: [0, 0, 0], sky: [0, 0, 0], pane: [0, 0, 0] };

export {
  AREA_GRID, AREA_PX, DARK_WORLD_BIT, DUNGEON_MODULE, EMPTY_ROOM, FADE_PER_MS, FIRST_SCROLL_STEP, FULL_SUN, HALF_DAY, HOUR_STEPS, KEPT_PLACES,
  LAST_SCROLL_STEP, LIT_MODULES, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, NOON, NO_AREA, NO_DAY, NO_ROOM_BASE, PAUSE_MODULE, PLAYED_MODULES, RAIN_LIFT,
  ROOM_GRID, STORY_HOUR,
  TILES_READY_STEP,
};
