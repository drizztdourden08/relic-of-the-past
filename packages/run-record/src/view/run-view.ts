/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunView, RunViewInput } from './run-view.type';
import { shownTimes } from '../clock/shown-times';
import { liveCode } from '../code/live-code';
import { splitRows } from '../splits/split-rows';
import { emptyRunView } from './empty-run-view';

const bestGapOf = (run: RunRecord, best: RunRecord | null, realMs: number): number | null => {
  if (best === null || run.status !== 'finished') return null;
  return realMs - (best.realMs + best.penaltyMs);
};

const runView = (input: RunViewInput): RunView => {
  const { run, best, now, enabled } = input;
  if (!enabled) return emptyRunView('off');
  if (run === null) return emptyRunView('none');
  const { realMs, gameMs } = shownTimes(run, now);
  return {
    status: run.status,
    runId: run.id,
    slot: run.slot,
    realMs,
    gameMs,
    penaltyMs: run.penaltyMs,
    rows: splitRows(run, best),
    counts: run.counts,
    sittings: run.sittings.length,
    marks: run.marks,
    code: liveCode(run),
    seedName: run.setup.seed?.name ?? null,
    race: run.setup.race ?? null,
    bestGapMs: bestGapOf(run, best, realMs),
  };
};

export { runView };
