/* @layer shared-run @kind logic */
import type { RunEventId } from '../record/run-record.type';
import { EVENT_PREFIX } from './split.constants';

const ledgerEvent = (bit: number): RunEventId => `${EVENT_PREFIX}${bit}`;

export { ledgerEvent };
