/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { RunContext } from '@rotp/game-data';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import {
  getSessionState, namedPlacementView, runKindOfSession, subscribeSessionStore,
} from '@app/game/randomizer-client';

const useRunContext = (): RunContext => {
  const [sessionState, setSessionState] = useState(() => getSessionState());
  const streaming = useStreamerMode();
  const text = useText();
  useEffect(() => subscribeSessionStore(setSessionState), []);
  return useMemo(() => {
    const view = namedPlacementView(sessionState.placement, streaming ? undefined : sessionState.foreignOwners, text);
    return { kind: runKindOfSession(sessionState), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck, itemPictures: view.pictureByCheck };
  }, [sessionState, streaming, text]);
};

export { useRunContext };
