/* @layer renderer-app @kind constants */
import type { CheckSpot } from './screen-checks.type';

const NO_SPOT: CheckSpot = { tile: null, position: null, floor: null, reachable: null };
const FRONT_ROWS: readonly number[] = [2, 3];
const CHEST_ATTR = 0x58;
const TOUCH_PX = { across: 12, along: 16 } as const;
const POT_FACES = [
  { row: 2, col: 0 }, { row: -2, col: 0 }, { row: 0, col: 2 }, { row: 0, col: -2 },
] as const;

const PERSON_KIND = 'npc';
const GROUND_ITEM_KIND = 'standing';
const GROUND_ITEM_SPRITE = 0xeb;
const SPRITE_REACH_PX = 24;
const NOT_SHOWN = 'the room shows it';

export {
  CHEST_ATTR, FRONT_ROWS, GROUND_ITEM_KIND, GROUND_ITEM_SPRITE, NO_SPOT, NOT_SHOWN, PERSON_KIND, POT_FACES, SPRITE_REACH_PX, TOUCH_PX,
};
