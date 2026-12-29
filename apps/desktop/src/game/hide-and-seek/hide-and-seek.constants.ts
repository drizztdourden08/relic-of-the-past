/* @layer bridge-wasm @kind constants */
import type { WalkCell } from '@rotp/game-core';

const SPECIAL_FROM = 0x80;
const DARK_BIT = 0x40;
const FEET = { x: 8, y: 16 } as const;

const TILE_PX = 8;
const WALL_CELLS: ReadonlySet<WalkCell> = new Set(['wall', 'void', 'out']);

const TICK_MS = 100;
const ROUND_BYTE = 0xff;
const TABLE_EVERY_MS = 1500;
const HELLO_EVERY_MS = 3000;
const CHECK_EVERY_MS = 700;
const WARMTH_EVERY_MS = 6000;
const CLUES_EVERY_MS = 3000;
const POSE_FRESH_MS = 1600;
const LAST_CHANCE_MS = 3000;
const CLAIM_AGAIN_MS = 2200;
const HOST_LOST_MS = 15_000;

const START_PLACE = { screen: 'overworld:44' } as const;
const STANDS_AFTER_MS = 300;
const MUSIC_RAM = 0x130;
const PAD_RAM = 0xf2;
const L_AND_R = 0x30;
const DONE_HELD_MS = 1000;
const GROUND_KEY = 'rotp.hide-and-seek.ground';
const SOMEWHERE_TRIES = 12;
const SCREEN_PX = 512;
const AREAS_IN_ROW = 8;
const OTHER_WORLD_PX = 8 * SCREEN_PX;

export {
  AREAS_IN_ROW, CHECK_EVERY_MS, CLAIM_AGAIN_MS, CLUES_EVERY_MS, DARK_BIT, DONE_HELD_MS, FEET, GROUND_KEY, HELLO_EVERY_MS, HOST_LOST_MS, L_AND_R, LAST_CHANCE_MS, MUSIC_RAM, OTHER_WORLD_PX, PAD_RAM, POSE_FRESH_MS, ROUND_BYTE, SCREEN_PX, SOMEWHERE_TRIES, SPECIAL_FROM, STANDS_AFTER_MS,
  START_PLACE, TABLE_EVERY_MS, TICK_MS, TILE_PX, WALL_CELLS, WARMTH_EVERY_MS,
};
