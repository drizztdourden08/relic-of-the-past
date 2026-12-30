/* @layer bridge-wasm @kind constants */
import type { RoomBase } from '../../shadow-casting-types';
import type { LightColor, RoomDay } from '../renderer/renderer.type';
import type { RoomState } from './live-scene.type';

const LIT_MODULES: ReadonlySet<number> = new Set([0x09, 0x0b, 0x0f, 0x10, 0x11]);
const SCROLL_MODULES: ReadonlySet<number> = new Set([0x09, 0x0b]);
const LONGEST_COVER_MS = 2500;
const HURRY_MS = 45;
const PAUSE_MODULE = 0x0e;
const LIT_STEPS: ReadonlySet<number> = new Set([
  0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17,
  0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1f, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2d,
]);
const LOADING_STEPS: ReadonlySet<number> = new Set([0x01, 0x02, 0x03, 0x0e, 0x0f, 0x10, 0x11, 0x18, 0x19, 0x1a, 0x1b, 0x25, 0x26, 0x27, 0x28]);
const FADE_PER_MS = 1 / 260;
const LOOK_EVERY_FRAMES = 6;
const REBUILD_MS = 12;
const KEPT_PLACES = 3;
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
  index: NO_AREA, words: null, seen: null, colors: null, before: null, scene: null, added: [], lampMark: 0, base: null, coming: null, isDark: false, sinceLook: 0, flames: 0, strength: 0, lastTime: 0,
};

const NO_ROOM_BASE: RoomBase = { day: '#ffffff', dayStrength: 0.62, night: '#ffffff', nightStrength: 0.62, nightAlone: 0.62, corners: 0.8, lampsByDay: 1, lamps: 1, windows: 1 };
const HOUR_STEPS = 20;
const WET_MOON = 0.6;
const CARRIED_LEVEL = 2;
const MOST_CARRIED = 2.4;
const FULL_SUN = 0.84;
const FULL_MOON = 0.4;
const PANE_TINT = 0.5;
const SKY_TINT = 0.4;
const DRY_STAGE = 2;
const WET_NIGHT_HOUR = 0;
const WHITE_LIGHT: LightColor = [1, 1, 1];
const NO_SUN: LightColor = [0, 0, 0];
const NO_DAY: RoomDay = { way: [0, 1], rise: 1, soft: 0, sun: NO_SUN, sky: NO_SUN, pane: NO_SUN, door: NO_SUN };
const CLOUDED = { sun: 0.9, spread: 0.2, grey: '#9aa6b4', tint: 0.6, saturation: 0.82 } as const;
const OVERCAST_STEPS = 16;

export {
  AREA_GRID, AREA_PX, CARRIED_LEVEL, CLOUDED, DARK_WORLD_BIT, DRY_STAGE, DUNGEON_MODULE, EMPTY_ROOM, FADE_PER_MS, FULL_MOON,
  FULL_SUN, HOUR_STEPS, HURRY_MS, KEPT_PLACES, LIT_MODULES, LIT_STEPS, LOADING_STEPS, LONGEST_COVER_MS, LONGEST_STEP_MS,
  LOOK_EVERY_FRAMES, MOST_CARRIED, NO_AREA, NO_DAY, NO_ROOM_BASE, NO_SUN, OVERCAST_STEPS, PANE_TINT, PAUSE_MODULE, PLAYED_MODULES, RAIN_LIFT,
  REBUILD_MS, ROOM_GRID, ROOM_MODULES, SCROLL_MODULES, SKY_TINT, STORY_HOUR, WET_MOON, WET_NIGHT_HOUR, WHITE_LIGHT,
};
