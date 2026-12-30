/* @layer bridge-wasm @kind constants */
import type { RoomBase } from '../../shadow-casting-types';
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
const PLAYED_MODULES: ReadonlySet<number> = new Set([0x07, 0x09, 0x0b]);
const EMPTY_ROOM: RoomState = {
  index: NO_AREA, words: null, scene: null, base: null, coming: null, isDark: false, sinceLook: 0, flames: 0, strength: 0, lastTime: 0,
};

const NO_ROOM_BASE: RoomBase = { day: '#ffffff', dayStrength: 0.62, night: '#ffffff', nightStrength: 0.62, nightAlone: 0.62, corners: 0.8, lampsByDay: 1, lamps: 1, windows: 1 };
const HOUR_STEPS = 10;
const NOON = 12.4;
const HALF_DAY = 6.4;
const ROOM_SUN = { color: '#fff4d6', strength: 3.2, full: 0.84, lean: 0.85, steep: 0.8, low: 0.42, soft: 0.045, sky: '#d6e6ff', skyStrength: 0.55, pane: [1, 1, 1] } as const;
const GREY_DAY = { color: '#b4c2d4', beam: 0.9, sky: 0.5, soft: 0.3, pane: [0.68, 0.74, 0.82] } as const;
const MOON_IN_ROOMS = { color: '#8fb0ff', strength: 0.42, wet: 0.1, sky: 0.12, lean: 0.4, pane: [0.33, 0.39, 0.52] } as const;

export {
  AREA_GRID, AREA_PX, DARK_WORLD_BIT, DUNGEON_MODULE, EMPTY_ROOM, FADE_PER_MS, FIRST_SCROLL_STEP, GREY_DAY, HALF_DAY, HOUR_STEPS, MOON_IN_ROOMS, NO_ROOM_BASE, NOON, ROOM_SUN,
  KEPT_PLACES, LAST_SCROLL_STEP, LIT_MODULES, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE, PLAYED_MODULES, ROOM_GRID,
  TILES_READY_STEP,
};
