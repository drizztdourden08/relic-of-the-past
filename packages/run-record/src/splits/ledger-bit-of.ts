/* @layer shared-run @kind logic */
import type { RunEventId } from '../record/run-record.type';
import { EVENT_PREFIX } from './split.constants';

const ledgerBitOf = (event: RunEventId): number | null => {
  if (!event.startsWith(EVENT_PREFIX)) return null;
  const bit = Number(event.slice(EVENT_PREFIX.length));
  return Number.isInteger(bit) ? bit : null;
};

export { ledgerBitOf };
