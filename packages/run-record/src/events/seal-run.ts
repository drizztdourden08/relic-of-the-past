/* @layer shared-run @kind logic */
import type { RunLogEntry, RunRecord } from '../record/run-record.type';
import { lastLink } from '../code/last-link';
import { shortCode } from '../code/short-code';
import { appendLog } from '../record/append-log';
import { finishDetail } from '../record/finish-detail';

const sealRun = (run: RunRecord, kind: RunLogEntry['kind'], at: number): RunRecord => {
  const logged = appendLog(run, { kind, detail: finishDetail(run) }, at);
  return { ...logged, code: shortCode(lastLink(logged)) };
};

export { sealRun };
