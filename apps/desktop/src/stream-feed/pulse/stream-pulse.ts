/* @layer renderer-lib @kind logic */
import { SLOW_BEATS } from '../stream-feed.constants';
import type { Pulse, Stop, Watch } from '../stream-feed.type';

const createPulse = (): Pulse => {
  const every = new Set<() => void>();
  const slowly = new Set<() => void>();
  const state = { frame: 0, beats: 0 };
  const idle = (): boolean => every.size === 0 && slowly.size === 0;
  const tick = (): void => {
    state.frame = 0;
    if (idle()) return;
    state.beats += 1;
    every.forEach((listener) => listener());
    if (state.beats % SLOW_BEATS === 0) slowly.forEach((listener) => listener());
    if (!idle()) state.frame = requestAnimationFrame(tick);
  };
  const rest = (): void => {
    if (!idle() || state.frame === 0) return;
    cancelAnimationFrame(state.frame);
    state.frame = 0;
  };
  const watchIn = (listeners: Set<() => void>): Watch => (listener): Stop => {
    listeners.add(listener);
    if (state.frame === 0) state.frame = requestAnimationFrame(tick);
    return () => {
      listeners.delete(listener);
      rest();
    };
  };
  return { beat: watchIn(every), slow: watchIn(slowly) };
};

const streamPulse = createPulse();

export { streamPulse };
