/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { RunContext } from '@rotp/game-data';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import {
  buildPlacementView, getSessionState, runKindOfSession, subscribeSessionStore,
} from '@app/game/randomizer-client';

const useRunContext = (): RunContext => {
  const [sessionState, setSessionState] = useState(() => getSessionState());
  const streaming = useStreamerMode();
  useEffect(() => subscribeSessionStore(setSessionState), []);
  return useMemo(() => {
    const view = buildPlacementView(sessionState.placement, streaming ? undefined : sessionState.foreignOwners);
    return { kind: runKindOfSession(sessionState), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck };
  }, [sessionState, streaming]);
};

export { useRunContext };
