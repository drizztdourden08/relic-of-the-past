/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { lastLink } from '../code/last-link';
import { shortCode } from '../code/short-code';
import { appendLog } from '../record/append-log';
import { closeOpenSitting } from '../record/close-open-sitting';
import { finishDetail } from '../record/finish-detail';

const finishRun = (run: RunRecord, event: RunEventOf<'finished'>): RunRecord => {
  const { at } = event;
  const closed: RunRecord = { ...run, sittings: closeOpenSitting(run.sittings, at) };
  const logged = appendLog(closed, { kind: 'finish', detail: finishDetail(closed) }, at);
  return { ...logged, status: 'finished', realMs: realMsAt(run, at), code: shortCode(lastLink(logged)) };
};

export { finishRun };
