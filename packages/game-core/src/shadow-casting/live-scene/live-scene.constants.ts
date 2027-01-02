/* @layer bridge-wasm @kind constants */
import type { RoomBase } from '../../shadow-casting-types';
import type { LightColor, RoomDay } from '../renderer/renderer.type';
import type { RoomState } from './live-scene.type';

const SEEN_MODULES: ReadonlySet<number> = new Set([0x08, 0x09, 0x0b, 0x0e, 0x0f, 0x10, 0x11]);
const IRIS_MODULES: ReadonlySet<number> = new Set([0x0f, 0x10]);
const LANDING_WIPE_STEP = 0x0f;
const GAME_OVER = { module: 0x12, circleStep: 3 } as const;
const LIT_MODULES: ReadonlySet<number> = new Set([0x09, 0x0b]);
const PAUSE_MODULE = 0x0e;
const FIRST_SCROLL_STEP = 1;
const WAVING_STEPS: ReadonlySet<number> = new Set([35, 44]);
const LOADING_STEPS = [[1, 3], [13, 17]] as const;
const LAST_SCROLL_STEP = 8;
const LONGEST_COVER_MS = 2500;
const HURRY_MS = 4;
const FADE_PER_MS = 1 / 260;
const LOOK_EVERY_FRAMES = 6;
const BRIGHTENING_STEP = 0x0a;
const EMBER_MS = 320;
const LOOK_AHEAD_FRAMES = 6;
const LANDS_AHEAD = 2;
const AHEAD_PX = 192;
const MOST_CHANGED = 400;
const LONGEST_STEP_MS = 100;
const AREA_GRID = 8;
const AREA_PX = 512;
const DARK_WORLD_BIT = 0x40;
const STORY_HOUR = 12;
const RAIN_LIFT = 0.75;
const NO_AREA = -1;
const DUNGEON_MODULE = 0x07;
const ROOM_MODULES: ReadonlySet<number> = new Set([DUNGEON_MODULE, 0x11]);
const ROOM_GRID = 16;
const PLAYED_MODULES: ReadonlySet<number> = new Set([0x07, 0x09, 0x0b]);
const EMPTY_ROOM: RoomState = {
  index: NO_AREA, slid: 0, slidNext: 0, words: null, seen: null, colors: null, before: null, scene: null, added: [], fires: [], burnt: null, embers: [], lampMark: 0, hasLamps: true, hasFire: true, doorPosts: true, base: null, coming: null, isDark: false, sinceLook: 0, flames: 0, strength: 0, lastTime: 0,
};

const NO_ROOM_BASE: RoomBase = { day: '#ffffff', dayStrength: 0.62, night: '#ffffff', nightStrength: 0.62, nightAlone: 0.62, corners: 0.8, lampsByDay: 1, lamps: 1, windows: 1 };
const GROUND_GONE = 0.1;
const GROUND_COLORS = { first: 32, end: 128 } as const;
const HOUR_STEPS = 20;
const WET_MOON = 0.6;
const CARRIED_LEVEL = 2;
const MOST_CARRIED = 2.4;
const FULL_SUN = 0.84;
const FULL_MOON = 0.4;
const PANE_TINT = 0.5;
const SKY_TINT = 0.4;
const DRY_STAGE = 2;
const TORCH_LIFT = 4;
const WET_NIGHT_HOUR = 0;
const WHITE_LIGHT: LightColor = [1, 1, 1];
const NO_SUN: LightColor = [0, 0, 0];
const NO_DAY: RoomDay = { way: [0, 1], rise: 1, soft: 0, sun: NO_SUN, sky: NO_SUN, pane: NO_SUN, door: NO_SUN };
const CLOUDED = { sun: 0.9, spread: 0.2, grey: '#9aa6b4', tint: 0.6, saturation: 0.82 } as const;
const OVERCAST_STEPS = 16;
const DRIFT_SHARE = 1.1;
const DRIFT_PICTURE_MS = 1000 / 60;

export {
  AHEAD_PX, AREA_GRID, AREA_PX, BRIGHTENING_STEP, CARRIED_LEVEL, CLOUDED, DARK_WORLD_BIT, DRIFT_PICTURE_MS, DRIFT_SHARE, DRY_STAGE, DUNGEON_MODULE, EMBER_MS, EMPTY_ROOM, FADE_PER_MS,
  FIRST_SCROLL_STEP, FULL_MOON, FULL_SUN, GAME_OVER, GROUND_COLORS, GROUND_GONE, HOUR_STEPS, HURRY_MS, IRIS_MODULES, LANDING_WIPE_STEP, LANDS_AHEAD, LAST_SCROLL_STEP,
  LIT_MODULES, LOADING_STEPS, LONGEST_COVER_MS, LONGEST_STEP_MS, LOOK_AHEAD_FRAMES, LOOK_EVERY_FRAMES, MOST_CARRIED, MOST_CHANGED, NO_AREA,
  NO_DAY, NO_ROOM_BASE, NO_SUN, OVERCAST_STEPS, PANE_TINT, PAUSE_MODULE, PLAYED_MODULES, RAIN_LIFT, 
  ROOM_GRID, ROOM_MODULES, SEEN_MODULES, SKY_TINT, STORY_HOUR, TORCH_LIFT, WAVING_STEPS, WET_MOON, WET_NIGHT_HOUR, WHITE_LIGHT,
};
