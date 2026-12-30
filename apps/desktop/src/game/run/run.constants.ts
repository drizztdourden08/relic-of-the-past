/* @layer bridge-wasm @kind constants */
const SAVE_EVERY_MS = 10_000;
const SLEEP_GAP_MS = 60_000;
const MS_PER_SECOND = 1000;
const ID_RADIX = 36;
const ID_TAIL_START = 2;
const ID_TAIL_END = 8;
const UNKNOWN_ROM = 'unknown';
const BEST_RUN_CANDIDATES = 40;

const LAST_WRITE_MS = 5000;

export {
  BEST_RUN_CANDIDATES, ID_RADIX, ID_TAIL_END, ID_TAIL_START, LAST_WRITE_MS, MS_PER_SECOND, SAVE_EVERY_MS,
  SLEEP_GAP_MS, UNKNOWN_ROM,
};
