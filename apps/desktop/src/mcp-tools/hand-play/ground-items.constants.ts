/* @layer renderer-app @kind constants */
import type { CheckRecord } from '@rotp/game-data';

const ITEM_Y_RAM = 0x202;

const ITEM_SLOTS: Readonly<Record<string, number>> = {
  'bow': 1,
  'boomerang': 2,
  'hookshot': 3,
  'bombs': 4,
  'powder': 5,
  'fire-rod': 6,
  'ice-rod': 7,
  'bombos': 8,
  'ether': 9,
  'quake': 10,
  'lamp': 11,
  'hammer': 12,
  'flute': 13,
  'shovel': 13,
  'net': 14,
  'book': 15,
  'bottle': 16,
  'somaria': 17,
  'byrna': 18,
  'cape': 19,
  'mirror': 20,
};

const TAP_FRAMES = 3;
const MENU_OPEN_FRAMES = 40;
const MENU_MOVE_FRAMES = 10;
const MENU_CLOSE_FRAMES = 40;
const MENU_MAX_TAPS = 24;
const USE_FRAMES = 3;
const USE_IDLE_FRAMES = 30;
const FACE_TAP_FRAMES = 2;

const ACTIONS: Readonly<Record<string, { button: string; frames: number; then: number }>> = {
  sword: { button: 'B', frames: 3, then: 20 },
  spin: { button: 'B', frames: 70, then: 40 },
  dash: { button: 'A', frames: 60, then: 20 },
  lift: { button: 'A', frames: 3, then: 30 },
  throw: { button: 'A', frames: 3, then: 20 },
  interact: { button: 'A', frames: 3, then: 10 },
};

const PLACED_CHECK_KINDS: ReadonlyArray<CheckRecord['kind']> = [
  'chest', 'npc', 'standing', 'boss', 'prize', 'keyDrop', 'potItem', 'dig', 'bonk',
];

export {
  ACTIONS, FACE_TAP_FRAMES, ITEM_SLOTS, ITEM_Y_RAM, MENU_CLOSE_FRAMES, MENU_MAX_TAPS, MENU_MOVE_FRAMES,
  MENU_OPEN_FRAMES, PLACED_CHECK_KINDS, TAP_FRAMES, USE_FRAMES, USE_IDLE_FRAMES,
};
