/* @layer shared-run @kind logic */
import { CHECK_WORDS, FRAMES_PER_SECOND, TICKS_PER_CHECK } from '../core/replay-counters.constants';
import type { ProofPart } from '../log/proof-log.type';
import type { FrameSpan } from './frame-span.type';
import { PACE_CHECKS, SLOWEST_PACE } from './pace.constants';

const slowSpans = ({ checks, pauses, startedAt }: ProofPart): FrameSpan[] => {
  const stopped = new Set([startedAt ?? 0, ...pauses].map((tick) => Math.floor(tick / TICKS_PER_CHECK)));
  const spans: FrameSpan[] = [];
  let first = 1;
  let spent = 0;
  for (let check = 1; check < checks.length / CHECK_WORDS; check += 1) {
    if (stopped.has(check) || check * TICKS_PER_CHECK < (startedAt ?? 0)) {
      first = check + 1;
      spent = 0;
      continue;
    }
    spent += checks[check * CHECK_WORDS + 2] ?? 0;
    if (check - first + 1 < PACE_CHECKS) continue;
    const from = checks[(first - 1) * CHECK_WORDS + 1] ?? 0;
    const to = checks[check * CHECK_WORDS + 1] ?? 0;
    if (((to - from) / FRAMES_PER_SECOND) * 1000 < spent * SLOWEST_PACE) spans.push({ from, to });
    first = check + 1;
    spent = 0;
  }
  return spans;
};

export { slowSpans };
