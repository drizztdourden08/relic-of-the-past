/* @layer shared-run @kind logic */
import { runCardFacts } from '../card/run-card-facts';
import type { RunFileCheck } from './check-run.type';
import { checkRun } from './check-run';
import { isRunRecord } from './is-run-record';
import { parseRunFile } from './parse-run-file';

const checkRunFile = (text: string): RunFileCheck => {
  const run = parseRunFile(text);
  const check = checkRun(run);
  return { check, facts: isRunRecord(run) ? runCardFacts(run, 0) : null, run: isRunRecord(run) ? run : null };
};

export { checkRunFile };
