/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { activeRace } from '@app/game/race/active-race';
import { getSessionState, runKindOfSession } from '@app/game/randomizer-client';
import { KIND_OF_RUN } from '../stream-feed.constants';

const readStreamSession = (): StreamSlices['session'] => {
  const state = getSessionState();
  const kind = KIND_OF_RUN[runKindOfSession(state)];
  return { kind, seedLabel: kind === 'local' && activeRace() === undefined ? (state.placement?.seed ?? null) : null };
};

export { readStreamSession };
