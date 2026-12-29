/* @layer shared-together @kind constants */
const SLOTS = 16;
const COLUMNS = 60;
const BLOCK_BYTES = SLOTS * COLUMNS + 14;
const PLAYER_BYTES = 8;
const BLOW_BYTES = 10;
const SEND_EVERY = 2;

const COLUMN = {
  objPriority: 2, yLow: 13, xLow: 14, yHigh: 15, xHigh: 16, aiState: 21, a: 22, c: 24, graphics: 25, state: 26, d: 27, delayMain: 28, delayAux: 29,
  type: 31, health: 34, stride: 37, f: 39, headDirection: 40, hitTimer: 44, floor: 47, oamFlags: 50, z: 52,
} as const;

const MOVING: readonly number[] = [
  COLUMN.type, COLUMN.xLow, COLUMN.xHigh, COLUMN.yLow, COLUMN.yHigh, COLUMN.z, COLUMN.aiState, COLUMN.c, COLUMN.graphics, COLUMN.d, COLUMN.delayMain,
  COLUMN.delayAux, COLUMN.health, COLUMN.stride, COLUMN.f, COLUMN.headDirection, COLUMN.hitTimer, COLUMN.floor, COLUMN.oamFlags, COLUMN.objPriority,
];

const KIND = { lead: 1, follow: 2, same: 3, whole: 4, ask: 5 } as const;
const PROBE_TYPE = 0x41;
const WHOLE_SLOTS = 2;
const GONE_FRAMES = 60;
const LATE_SAMPLES = 40;
const CLOCK_SLACK = 2;
const FAR_JUMP = 32;
const SHORT_JUMP = 4;

const MOMENTS = 24;
const HISTORY = 160;
const PROOF_BACK = 60;
const AHEAD_SHIFT = 128;
const WHOLE_PARTS = 2;
const PART_BYTES = Math.ceil(BLOCK_BYTES / WHOLE_PARTS);
const ASK_EVERY = 15;
const TUNE_EVERY = 20;
const PROOF_START = 0x811c9dc5;
const PROOF_PRIME = 0x01000193;

export {
  AHEAD_SHIFT, ASK_EVERY, BLOCK_BYTES, BLOW_BYTES, CLOCK_SLACK, COLUMN, COLUMNS, FAR_JUMP, GONE_FRAMES, HISTORY, KIND, LATE_SAMPLES, MOMENTS, MOVING, PART_BYTES,
  PLAYER_BYTES, PROBE_TYPE, PROOF_BACK, PROOF_PRIME, PROOF_START, SEND_EVERY, SHORT_JUMP, SLOTS, TUNE_EVERY, WHOLE_PARTS, WHOLE_SLOTS,
};
