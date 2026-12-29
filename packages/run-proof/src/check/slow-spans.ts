/* @layer shared-run @kind logic */
import { FRAMES_PER_SECOND, TICKS_PER_CHECK } from '../core/replay-counters.constants';
import type { ProofPart } from '../log/proof-log.type';
import type { CheckRow } from './check-row.type';
import { checksOf } from './checks-of';
import type { FrameSpan } from './frame-span.type';
import { PACE_CHECKS, SLOWEST_PACE } from './pace.constants';

const spanOf = (before: CheckRow, rows: readonly CheckRow[]): FrameSpan[] => {
  const from = before.frame;
  const to = rows.at(-1)?.frame ?? from;
  const spent = rows.reduce((sum, { ms }) => sum + ms, 0);
  return ((to - from) / FRAMES_PER_SECOND) * 1000 < spent * SLOWEST_PACE ? [{ from, to }] : [];
};

const slowSpans = ({ checks, pauses, startedAt }: ProofPart): FrameSpan[] => {
  const start = startedAt ?? 0;
  const stopped = new Set([start, ...pauses].map((tick) => Math.floor(tick / TICKS_PER_CHECK)));
  const rows = checksOf(checks);
  const spans: FrameSpan[] = [];
  let before = rows[0];
  let taken: CheckRow[] = [];
  rows.slice(1).forEach((row, at) => {
    const check = at + 1;
    const counts = !stopped.has(check) && check * TICKS_PER_CHECK >= start;
    if (counts) taken.push(row);
    if (before !== undefined && taken.length === PACE_CHECKS) spans.push(...spanOf(before, taken));
    if (counts && taken.length < PACE_CHECKS) return;
    before = row;
    taken = [];
  });
  return spans;
};

export { slowSpans };
