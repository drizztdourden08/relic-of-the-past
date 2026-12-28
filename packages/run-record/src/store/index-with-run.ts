/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunIndex } from './run-index.type';
import { MAX_KEPT_RUNS } from './run-index.constants';
import { summaryOf } from './summary-of';

const indexWithRun = (index: RunIndex, run: RunRecord, now: number): RunIndex => {
  const others = index.runs.filter(({ id }) => id !== run.id);
  return { ...index, runs: [...others, summaryOf(run, now)].slice(-MAX_KEPT_RUNS) };
};

export { indexWithRun };
