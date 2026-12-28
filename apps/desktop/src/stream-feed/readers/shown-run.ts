/* @layer renderer-lib @kind logic */
import type { RunContext } from '@rotp/game-data';
import { getSessionState, namedPlacementView, runKindOfSession } from '@app/game/randomizer-client';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { gameI18n } from '@app/shell/game-locale';

type SessionNow = ReturnType<typeof getSessionState>;

const held: { state: SessionNow | null; streaming: boolean; run: RunContext } = { state: null, streaming: false, run: {} };

const shownRun = (): RunContext => {
  const state = getSessionState();
  const streaming = streamerModeOn();
  if (held.state === state && held.streaming === streaming) return held.run;
  const view = namedPlacementView(state.placement, streaming ? undefined : state.foreignOwners, gameI18n.text);
  held.state = state;
  held.streaming = streaming;
  held.run = { kind: runKindOfSession(state), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck };
  return held.run;
};

export { shownRun };
