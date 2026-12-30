/* @layer shared-run @kind logic */
import { RUN_WORDS } from '../core/replay-counters.constants';

const runsUpTo = (runs: Uint32Array, tick: number): Uint32Array | null => {
  const kept: number[] = [];
  let left = tick;
  for (let at = 0; at < runs.length && left > 0; at += RUN_WORDS) {
    const count = Math.min(left, runs[at + 1] ?? 0);
    kept.push(runs[at] ?? 0, count);
    left -= count;
  }
  return left > 0 ? null : Uint32Array.from(kept);
};

export { runsUpTo };
