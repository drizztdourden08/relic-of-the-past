/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { MANUAL_EVENT } from './split.constants';
import { splitsForEvent } from './splits-for-event';

const nextManualSplit = (run: RunRecord): string | null => splitsForEvent(run, MANUAL_EVENT)[0] ?? null;

export { nextManualSplit };
