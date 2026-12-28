/* @layer shared-run @kind logic */
import type { RunEventId } from '../record/run-record.type';
import { EVENT_PREFIX, FIRST_HOST_CODE, HOST_EVENT_CODES } from './split.constants';

const eventIdOfCode = (code: number): RunEventId | null => {
  if (code >= 0 && code < FIRST_HOST_CODE) return `${EVENT_PREFIX}${code}`;
  const host = Object.entries(HOST_EVENT_CODES).find(([, value]) => value === code);
  return host?.[0] ?? null;
};

export { eventIdOfCode };
