/* @layer renderer-app @kind logic */
import { POLL_INTERVAL_MS } from '@drizztdourden08/brock-randomizer/session';
import { firedLocations } from '@rotp/randomizer';
import { announceGifts } from '@app/game/randomizer-client/server-gifts';
import { syncCountedLocations } from '@app/game/randomizer-client/saved-locations';
import { getCompletedChecks, pollRoomFlags } from '@app/game/tracker';
import type { RandomizerGame } from '@drizztdourden08/brock-randomizer';
import { pollSync } from './poll-sync';

const rotpPoll: NonNullable<RandomizerGame['poll']> = {
  intervalMs: POLL_INTERVAL_MS,
  completed: () => {
    if (pollSync.rebaselinePending) pollRoomFlags();
    pollSync.rebaselinePending = false;
    return new Set<string>([...getCompletedChecks(), ...firedLocations()]);
  },
  beforePoll: () => {
    syncCountedLocations();
    announceGifts();
  },
};

export { rotpPoll };
