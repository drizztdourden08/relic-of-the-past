/* @layer bridge-wasm @kind store */
import type { PlayClock } from './play-clock.type';

interface PlayClockState {
  current: PlayClock | null;
  queue: Promise<void>;
}

const playClockState: PlayClockState = { current: null, queue: Promise.resolve() };

export { playClockState };
