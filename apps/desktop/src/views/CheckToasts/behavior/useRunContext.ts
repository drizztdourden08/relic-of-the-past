/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { RunContext } from '@rotp/game-data';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { useTrackerTells } from '@app/hooks/useTrackerTells';
import { itemsHidden } from '@app/game/told';
import {
  getSessionState, namedPlacementView, runKindOfSession, subscribeSessionStore,
} from '@app/game/randomizer-client';

const useRunContext = (): RunContext => {
  const [sessionState, setSessionState] = useState(() => getSessionState());
  const streaming = useStreamerMode();
  const text = useText();
  const { tells } = useTrackerTells(sessionState.placement);
  useEffect(() => subscribeSessionStore(setSessionState), []);
  return useMemo(() => {
    const view = namedPlacementView(sessionState.placement, streaming ? undefined : sessionState.foreignOwners, text);
    return itemsHidden({
      kind: runKindOfSession(sessionState), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck, itemPictures: view.pictureByCheck,
    }, tells);
  }, [sessionState, streaming, text, tells]);
};

export { useRunContext };
