/* @layer renderer-app @kind logic */
import { useSessionStore } from '@drizztdourden08/brock-randomizer/renderer';
import { getSessionState } from '@app/game/randomizer-client';
import type { SessionSlice } from './widget-mirror.type';

const readSessionSlice = (): SessionSlice => {
  const { session, placement, foreignOwners } = getSessionState();
  return { kind: session?.kind ?? null, status: useSessionStore.getState().status, placement, foreignOwners };
};

export { readSessionSlice };
