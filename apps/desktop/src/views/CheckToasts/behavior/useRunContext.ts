/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { RunContext } from '@rotp/game-data';
import {
  buildPlacementView, getSessionState, runKindOfSession, subscribeSessionStore,
} from '@app/game/randomizer-client';

const useRunContext = (): RunContext => {
  const [sessionState, setSessionState] = useState(() => getSessionState());
  useEffect(() => subscribeSessionStore(setSessionState), []);
  return useMemo(() => {
    const view = buildPlacementView(sessionState.placement, sessionState.foreignOwners);
    return { kind: runKindOfSession(sessionState), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck };
  }, [sessionState]);
};

export { useRunContext };
