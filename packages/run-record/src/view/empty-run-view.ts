/* @layer shared-run @kind logic */
import type { RunView, RunViewStatus } from './run-view.type';
import { EMPTY_COUNTS } from '../record/run-record.constants';

const emptyRunView = (status: RunViewStatus): RunView => ({
  status,
  runId: null,
  slot: null,
  realMs: 0,
  gameMs: 0,
  penaltyMs: 0,
  rows: [],
  counts: { ...EMPTY_COUNTS },
  sittings: 0,
  marks: [],
  code: null,
  seedName: null,
  race: null,
  bestGapMs: null,
});

export { emptyRunView };
