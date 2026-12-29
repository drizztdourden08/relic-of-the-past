/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { closeOpenSitting } from '../record/close-open-sitting';
import { sealRun } from './seal-run';

const giveUpRun = (run: RunRecord, event: RunEventOf<'given-up'>): RunRecord => {
  const { at } = event;
  const closed: RunRecord = { ...run, sittings: closeOpenSitting(run.sittings, at) };
  const ended = run.setup.race === undefined ? closed : sealRun(closed, 'forfeit', at);
  return { ...ended, status: 'given-up', realMs: realMsAt(run, at) };
};

export { giveUpRun };
