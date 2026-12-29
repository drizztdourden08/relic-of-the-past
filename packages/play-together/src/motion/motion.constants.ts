/* @layer shared-together @kind constants */
import type { Miss } from './motion.type';

const SEND_EVERY_MS = 33;
const STILL_EVERY_MS = 500;
const BUFFER_MS = 50;
const PREDICT_MS = 100;
const SNAP_PX = 48;
const KEEP_SNAPSHOTS = 16;
const SILENT_MS = 2000;
const LOADING_MS = 300;
const EASE_MS = 100;
const OFFSET_DRIFT = 0.01;
const RESTART_MS = 5000;
const WORLD = 0x10000;
const NO_MISS: Miss = { x: 0, y: 0, since: 0 };

export {
  BUFFER_MS, EASE_MS, KEEP_SNAPSHOTS, LOADING_MS, NO_MISS, OFFSET_DRIFT, PREDICT_MS, RESTART_MS, SEND_EVERY_MS, SILENT_MS, SNAP_PX,
  STILL_EVERY_MS, WORLD,
};
