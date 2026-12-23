/* @layer bridge-wasm @kind logic */
import { savePlayTime } from '../../storage/profile-data-store';
import type { PlayClock } from './play-clock.type';
import { queuePlayTime } from './queue-play-time';
import { uncountedMs } from './uncounted-ms';

const countPlayTime = (clock: PlayClock): Promise<void> => {
  clock.sinceMs += uncountedMs(clock);
  clock.countedAt = performance.now();
  return queuePlayTime(async () => {
    if (clock.beforeMs !== null) await savePlayTime(clock.profileId, clock.beforeMs + clock.sinceMs);
  });
};

export { countPlayTime };
