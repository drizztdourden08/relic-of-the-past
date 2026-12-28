/* @layer shared-run @kind logic */
import type { RunLogEntry, RunRecord } from './run-record.type';
import { chainLink } from '../code/chain-link';
import { lastLink } from '../code/last-link';
import { realMsAt } from '../clock/real-ms-at';

const appendLog = (run: RunRecord, entry: Pick<RunLogEntry, 'kind' | 'detail'>, at: number): RunRecord => {
  const body = { ...entry, realMs: realMsAt(run, at), frames: run.frames };
  return { ...run, log: [...run.log, { ...body, link: chainLink(lastLink(run), body) }] };
};

export { appendLog };
