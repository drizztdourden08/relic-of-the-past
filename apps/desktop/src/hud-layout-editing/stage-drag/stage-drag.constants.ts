/* @layer renderer-components @kind constants */
import type { StagePoint } from './stage-drag.type';

const SNAP_REACH = 3;
const NUDGE_STEP = 1;
const NUDGE_STRIDE = 8;

const NUDGE_KEYS: Readonly<Record<string, StagePoint>> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

export { NUDGE_KEYS, NUDGE_STEP, NUDGE_STRIDE, SNAP_REACH };
