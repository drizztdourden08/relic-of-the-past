/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { lastLink } from '../code/last-link';
import { shortCode } from '../code/short-code';
import { appendLog } from '../record/append-log';
import { closeOpenSitting } from '../record/close-open-sitting';
import { finishDetail } from '../record/finish-detail';

const sealed = (run: RunRecord, at: number): RunRecord => {
  const logged = appendLog(run, { kind: 'forfeit', detail: finishDetail(run) }, at);
  return { ...logged, code: shortCode(lastLink(logged)) };
};

const giveUpRun = (run: RunRecord, event: RunEventOf<'given-up'>): RunRecord => {
  const { at } = event;
  const closed: RunRecord = { ...run, sittings: closeOpenSitting(run.sittings, at) };
  const ended = run.setup.race === undefined ? closed : sealed(closed, at);
  return { ...ended, status: 'given-up', realMs: realMsAt(run, at) };
};

export { giveUpRun };
