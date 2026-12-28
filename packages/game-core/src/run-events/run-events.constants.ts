/* @layer bridge-wasm @kind constants */
import type { RawRunEvent, RunClockEvent } from './run-events.type';

const RUN_EVENT_DECODERS: Readonly<Record<number, (raw: RawRunEvent) => RunClockEvent>> = {
  1: ({ a, b, frames }) => ({ kind: 'file-entered', slot: a, hash: b >>> 0, frames }),
  2: ({ a, frames }) => ({ kind: 'new-file', slot: a, frames }),
  3: ({ frames }) => ({ kind: 'save-quit', frames }),
  4: ({ frames }) => ({ kind: 'death', frames }),
  5: ({ frames }) => ({ kind: 'finished', frames }),
  6: ({ a, b, frames }) => ({ kind: 'story', code: a, held: b !== 0, frames }),
  7: ({ a, frames }) => ({ kind: 'saved', hash: a >>> 0, frames }),
};

export { RUN_EVENT_DECODERS };
