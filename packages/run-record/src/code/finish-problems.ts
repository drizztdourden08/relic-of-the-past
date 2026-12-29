/* @layer shared-run @kind logic */
import type { RunLogEntry, RunRecord } from '../record/run-record.type';
import type { RunProblem } from './check-run.type';
import { finishDetail } from '../record/finish-detail';
import { shortCode } from './short-code';

const endKindOf = ({ status, setup }: RunRecord): RunLogEntry['kind'] | null => {
  if (status === 'finished') return 'finish';
  return status === 'given-up' && setup.race !== undefined ? 'forfeit' : null;
};

const finishProblems = (run: RunRecord): RunProblem[] => {
  const last = run.log.at(-1);
  if (last === undefined || last.kind !== endKindOf(run)) return ['not-finished'];
  const sameFinish = last.detail === finishDetail(run) && last.realMs === run.realMs && last.frames === run.frames;
  const sameCode = run.code === shortCode(last.link);
  return [...(sameFinish ? [] : ['finish-mismatch' as const]), ...(sameCode ? [] : ['code-mismatch' as const])];
};

export { finishProblems };
