/* @layer shared-run @kind logic */
import { RUN_WORDS } from '../core/replay-counters.constants';

const frameOfTick = (runs: Uint32Array, tick: number): number => {
  let frames = 0;
  let left = tick;
  for (let at = 0; at < runs.length && left > 0; at += RUN_WORDS) {
    const count = Math.min(left, runs[at + 1] ?? 0);
    frames += count * (((runs[at] ?? 0) >>> 16) & 0xff);
    left -= count;
  }
  return frames;
};

export { frameOfTick };
