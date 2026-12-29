/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';

const newFile = (run: RunRecord, _event: RunEventOf<'new-file'>): RunRecord => ({ ...run, taken: [], savedSplits: [] });

export { newFile };
