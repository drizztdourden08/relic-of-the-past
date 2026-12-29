/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { resumeRun } from './resume-run';

const enterFile = (run: RunRecord, event: RunEventOf<'file-entered'>): RunRecord => {
  const kept = new Set(run.savedSplits);
  return { ...resumeRun(run, event), slot: event.slot ?? run.slot, taken: run.taken.filter(({ id }) => kept.has(id)) };
};

export { enterFile };
