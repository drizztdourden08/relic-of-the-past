/* @layer bridge-wasm @kind store */
import type { RunSession } from './run-session.type';

const runSession: RunSession = { on: false, lastFrames: 0, lastTick: 0, queue: Promise.resolve(), saveTimer: null, quitWritten: false };

export { runSession };
