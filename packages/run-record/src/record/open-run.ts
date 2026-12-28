/* @layer shared-run @kind logic */
import type { OpenRunInput, RunRecord } from './run-record.type';
import { EMPTY_COUNTS, RUN_VERSION } from './run-record.constants';

const openRun = (input: OpenRunInput): RunRecord => {
  const { id, slot, setup, at, late } = input;
  return {
    v: RUN_VERSION,
    id,
    slot,
    status: 'running',
    setup,
    realMs: 0,
    frames: 0,
    sittings: [{ from: at, to: null }],
    counts: { ...EMPTY_COUNTS },
    penaltyMs: 0,
    marks: late ? ['started-late'] : [],
    taken: [],
    savedSplits: [],
    log: [],
    code: null,
  };
};

export { openRun };
