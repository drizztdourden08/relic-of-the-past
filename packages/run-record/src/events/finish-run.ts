/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { closeOpenSitting } from '../record/close-open-sitting';
import { sealRun } from './seal-run';

const finishRun = (run: RunRecord, { at }: RunEventOf<'finished'>): RunRecord => {
  const sealed = sealRun({ ...run, sittings: closeOpenSitting(run.sittings, at) }, 'finish', at);
  return { ...sealed, status: 'finished', realMs: realMsAt(run, at) };
};

export { finishRun };
