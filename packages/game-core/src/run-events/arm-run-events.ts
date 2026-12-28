/* @layer bridge-wasm @kind logic */
import type { RawRunEvent, RunClockHandler } from './run-events.type';
import { decodeRunEvent } from './decode-run-event';

const armRunEvents = (handler: RunClockHandler): void => {
  const deferOutOfWasmFrame = (...[kind, a, b, frames]: number[]): void => {
    const raw: RawRunEvent = { kind: kind ?? 0, a: a ?? 0, b: b ?? 0, frames: frames ?? 0 };
    const event = decodeRunEvent(raw);
    if (event !== null) queueMicrotask(() => handler(event));
  };
  Object.assign(window, { __onRunEvent: deferOutOfWasmFrame });
};

export { armRunEvents };
