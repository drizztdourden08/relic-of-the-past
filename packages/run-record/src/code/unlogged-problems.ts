/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunProblem } from './check-run.type';

const unloggedProblems = (run: RunRecord): RunProblem[] => {
  const splits = run.log.filter(({ kind }) => kind === 'split');
  const marks = new Set(run.log.filter(({ kind }) => kind === 'mark').map(({ detail }) => detail));
  const splitLogged = run.taken.every((time) =>
    splits.some(({ detail, realMs, frames }) => detail === time.id && ((time.realMs === 0 && time.frames === 0) || (realMs === time.realMs && frames === time.frames))));
  const markLogged = run.marks.every((mark) => mark === 'started-late' || marks.has(mark));
  return [...(splitLogged ? [] : ['split-not-logged' as const]), ...(markLogged ? [] : ['mark-not-logged' as const])];
};

export { unloggedProblems };
