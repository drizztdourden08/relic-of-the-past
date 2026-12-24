/* @layer bridge-wasm @kind types */
import type { PlayClock } from './play-clock.type';

interface PlayClockState {
  current: PlayClock | null;
  queue: Promise<void>;
}

export type { PlayClockState };
