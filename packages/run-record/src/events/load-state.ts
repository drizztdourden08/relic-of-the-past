/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { appendLog } from '../record/append-log';
import { addMark } from './add-mark';

const loadState = (run: RunRecord, event: RunEventOf<'state-loaded'>): RunRecord => {
  const { at, splits } = event;
  const kept = new Set(splits);
  const marked = addMark(run, { kind: 'mark', mark: 'states', at });
  const loaded: RunRecord = {
    ...marked,
    counts: { ...marked.counts, stateLoads: marked.counts.stateLoads + 1 },
    penaltyMs: marked.penaltyMs + marked.setup.rules.loadPenaltyMs,
    taken: marked.taken.filter(({ id }) => kept.has(id)),
  };
  return appendLog(loaded, { kind: 'splits-matched', detail: [...kept].sort().join(',') }, at);
};

export { loadState };
