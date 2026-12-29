/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { sameList } from './same-list';
import { sameSeed } from './same-seed';

const comparable = (run: RunRecord, to: RunRecord): boolean =>
  run.id !== to.id
  && run.status === 'finished'
  && !run.marks.includes('started-late')
  && sameList(run.setup.splits, to.setup.splits)
  && run.setup.race?.code === to.setup.race?.code
  && sameSeed(run.setup.seed, to.setup.seed);

const bestRun = (runs: readonly RunRecord[], to: RunRecord): RunRecord | null => {
  const finished = runs.filter((run) => comparable(run, to));
  finished.sort((a, b) => a.realMs + a.penaltyMs - (b.realMs + b.penaltyMs));
  return finished[0] ?? null;
};

export { bestRun };
