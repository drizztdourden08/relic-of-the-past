/* @layer shared-run @kind logic */
import type { RunMark, RunRecord } from '../record/run-record.type';

const raceRulesKept = ({ marks, setup }: Pick<RunRecord, 'marks' | 'setup'>): boolean => {
  const { saveStates, turbo, cheats } = setup.rules;
  const fine = new Set<RunMark>(['crash', 'copied', 'race-ended', ...(saveStates ? ['states' as const] : []), ...(turbo ? ['turbo' as const] : []), ...(cheats ? ['cheats' as const] : [])]);
  return marks.every((mark) => fine.has(mark));
};

export { raceRulesKept };
