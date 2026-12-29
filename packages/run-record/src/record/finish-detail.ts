/* @layer shared-run @kind logic */
import type { RunRecord } from './run-record.type';
import { canonicalJson } from '../code/canonical-json';

const finishDetail = (run: RunRecord): string => {
  const { counts, penaltyMs, marks, taken, sittings } = run;
  const startedAt = run.setup.race === undefined ? undefined : sittings[0]?.from;
  return canonicalJson({ counts, penaltyMs, marks: [...marks].sort(), taken, sittings: sittings.length, startedAt });
};

export { finishDetail };
