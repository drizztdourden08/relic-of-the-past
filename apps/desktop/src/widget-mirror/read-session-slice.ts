/* @layer renderer-app @kind logic */
import { useSessionStore } from '@drizztdourden08/brock-randomizer/renderer';
import { NO_OWNERS } from '@rotp/randomizer';
import { getSessionState } from '@app/game/randomizer-client';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import type { SessionSlice } from './widget-mirror.type';

const readSessionSlice = (): SessionSlice => {
  const { session, placement, foreignOwners } = getSessionState();
  return {
    kind: session?.kind ?? null,
    status: useSessionStore.getState().status,
    placement,
    foreignOwners: streamerModeOn() ? NO_OWNERS : foreignOwners,
  };
};

export { readSessionSlice };
