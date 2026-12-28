/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { appendLog } from '../record/append-log';

const addMark = (run: RunRecord, event: RunEventOf<'mark'>): RunRecord => {
  const { mark, at } = event;
  if (run.marks.includes(mark)) return run;
  return appendLog({ ...run, marks: [...run.marks, mark] }, { kind: 'mark', detail: mark }, at);
};

export { addMark };
