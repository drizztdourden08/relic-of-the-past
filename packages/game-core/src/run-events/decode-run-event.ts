/* @layer bridge-wasm @kind logic */
import type { RawRunEvent, RunClockEvent } from './run-events.type';
import { RUN_EVENT_DECODERS } from './run-events.constants';

const decodeRunEvent = (raw: RawRunEvent): RunClockEvent | null => {
  const decode = RUN_EVENT_DECODERS[raw.kind];
  return decode === undefined ? null : decode(raw);
};

export { decodeRunEvent };
