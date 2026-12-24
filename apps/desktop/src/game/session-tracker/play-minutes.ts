/* @layer bridge-wasm @kind logic */
import { playClockState } from './play-clock-state';
import { MINUTE_MS } from './play-clock.constants';
import { uncountedMs } from './uncounted-ms';

const playMinutes = (profileId: string | null): number => {
  const { current } = playClockState;
  if (!current || current.profileId !== profileId) return 0;
  return Math.floor(((current.beforeMs ?? 0) + current.sinceMs + uncountedMs(current)) / MINUTE_MS);
};

export { playMinutes };
