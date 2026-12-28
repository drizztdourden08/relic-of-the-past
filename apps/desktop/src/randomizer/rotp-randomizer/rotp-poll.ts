/* @layer renderer-app @kind logic */
import { rescanShopCatchUp } from '@rotp/randomizer';
import { POLL_INTERVAL_MS } from '@drizztdourden08/brock-randomizer/session';
import type { RandomizerGame } from '@drizztdourden08/brock-randomizer';
import { rotpPollCompleted } from './rotp-poll-completed';

const rotpPoll: NonNullable<RandomizerGame['poll']> = {
  intervalMs: POLL_INTERVAL_MS,
  completed: rotpPollCompleted,
  beforePoll: rescanShopCatchUp,
};

export { rotpPoll };
