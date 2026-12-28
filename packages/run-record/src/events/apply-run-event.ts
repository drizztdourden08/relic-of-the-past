/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEvent } from './run-event.type';
import { isLocked } from '../clock/is-locked';
import { RUN_EVENT_HANDLERS } from './run-event-handlers.constants';

const applyRunEvent = (run: RunRecord, event: RunEvent): RunRecord => {
  if (isLocked(run)) return run;
  const handle = RUN_EVENT_HANDLERS[event.kind] as (run: RunRecord, event: RunEvent) => RunRecord;
  return handle(run, event);
};

export { applyRunEvent };
