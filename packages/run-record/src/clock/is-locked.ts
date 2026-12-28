/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';

const isLocked = (run: RunRecord): boolean => run.status === 'finished' || run.status === 'given-up';

export { isLocked };
