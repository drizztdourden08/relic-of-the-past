/* @layer shared-run @kind constants */
import type { RunCounts } from '../record/run-record.type';
import type { CountedEvent } from './run-event.type';

const COUNT_OF_EVENT: Readonly<Record<CountedEvent, keyof RunCounts>> = {
  death: 'deaths',
  'save-quit': 'saveQuits',
  reset: 'resets',
  'state-saved': 'stateSaves',
};

export { COUNT_OF_EVENT };
