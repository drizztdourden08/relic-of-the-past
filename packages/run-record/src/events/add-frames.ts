/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';

const addFrames = (run: RunRecord, event: RunEventOf<'frames'>): RunRecord => ({ ...run, frames: run.frames + Math.max(0, event.frames) });

export { addFrames };
