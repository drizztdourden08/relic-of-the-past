/* @layer renderer-app @kind constants */
import { TELEPORT_CODE } from '@rotp/game-core';

const AXIS_BUTTONS = {
  x: { back: 'Left', forth: 'Right' },
  y: { back: 'Up', forth: 'Down' },
} as const;

const CUT_CODES: ReadonlySet<number> = new Set([TELEPORT_CODE.dialogOrMenu, TELEPORT_CODE.transition, TELEPORT_CODE.linkDead]);

const SWIM_ARRIVE_PX = 5;
const SWIM_STALL_LIMIT = 24;
const SWIM_HOLD_FRAMES = 6;

const CROSS_HOLD_FRAMES = 2;
const CROSS_PUSH_FRAMES = 64;
const CROSS_SETTLE_FRAMES = 300;
const CROSS_REACH_PX = 28;

const REPLANS = 14;
const DETOUR_PX = 20;
const BAR_NEAR_PX = 24;
const BAR_BOX_PX = 14;

const EXACT_PX = 7;
const HELD_FRAMES = 90;

export {
  AXIS_BUTTONS, BAR_BOX_PX, BAR_NEAR_PX, CROSS_HOLD_FRAMES, CROSS_PUSH_FRAMES, CROSS_REACH_PX, CROSS_SETTLE_FRAMES, CUT_CODES,
  DETOUR_PX, EXACT_PX, HELD_FRAMES, REPLANS, SWIM_ARRIVE_PX, SWIM_HOLD_FRAMES, SWIM_STALL_LIMIT,
};
