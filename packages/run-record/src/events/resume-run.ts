/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { closeOpenSitting } from '../record/close-open-sitting';

const isSitting = (run: RunRecord): boolean => run.status === 'running' && run.sittings.some(({ to }) => to === null);

const resumeRun = (run: RunRecord, event: { at: number }): RunRecord => {
  if (isSitting(run)) return run;
  return { ...run, status: 'running', sittings: [...closeOpenSitting(run.sittings, event.at), { from: event.at, to: null }] };
};

export { resumeRun };
