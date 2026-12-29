/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { appendLog } from '../record/append-log';
import { canonicalJson } from '../code/canonical-json';

const addBuild = (run: RunRecord, event: RunEventOf<'build'>): RunRecord => {
  const { build, at } = event;
  const { version, system, hash } = build;
  const detail = canonicalJson({ version, system, hash });
  const last = run.log.filter(({ kind }) => kind === 'build').at(-1);
  return last?.detail === detail ? run : appendLog(run, { kind: 'build', detail }, at);
};

export { addBuild };
