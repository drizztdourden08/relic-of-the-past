/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { RUN_VERSION } from '../record/run-record.constants';

const isRunRecord = (value: unknown): value is RunRecord => {
  if (value === null || typeof value !== 'object') return false;
  const { v, id, setup, log, taken, marks, sittings, counts } = value as Partial<RunRecord>;
  const lists = [log, taken, marks, sittings].every((list) => Array.isArray(list));
  return v === RUN_VERSION && typeof id === 'string' && typeof setup === 'object' && typeof counts === 'object' && lists;
};

export { isRunRecord };
