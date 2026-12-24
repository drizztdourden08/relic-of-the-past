/* @layer bridge-wasm @kind store */
import type { PlayClockState } from './play-clock-state.type';

const playClockState: PlayClockState = { current: null, queue: Promise.resolve() };

export { playClockState };
