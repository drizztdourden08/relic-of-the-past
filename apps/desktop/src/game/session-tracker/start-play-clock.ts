/* @layer bridge-wasm @kind logic */
import { loadPlayTime } from '../../storage/profile-data-store';
import { countPlayTime } from './count-play-time';
import { playClockState } from './play-clock-state';
import { MINUTE_MS } from './play-clock.constants';
import type { PlayClock } from './play-clock.type';
import { queuePlayTime } from './queue-play-time';

const startPlayClock = (profileId: string): void => {
  const clock: PlayClock = {
    profileId, beforeMs: null, sinceMs: 0, countedAt: performance.now(), timer: undefined,
  };
  clock.timer = setInterval(() => { void countPlayTime(clock); }, MINUTE_MS);
  playClockState.current = clock;
  void queuePlayTime(async () => {
    clock.beforeMs = await loadPlayTime(profileId);
  });
};

export { startPlayClock };
