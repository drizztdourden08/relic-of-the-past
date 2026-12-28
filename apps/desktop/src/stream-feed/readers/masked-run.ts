/* @layer renderer-lib @kind logic */
import type { RunContext } from '@rotp/game-data';
import { getSessionState, namedPlacementView, runKindOfSession } from '@app/game/randomizer-client';
import { gameI18n } from '@app/shell/game-locale';

type SessionNow = ReturnType<typeof getSessionState>;

const held: { state: SessionNow | null; run: RunContext } = { state: null, run: {} };

const maskedRun = (): RunContext => {
  const state = getSessionState();
  if (held.state === state) return held.run;
  const view = namedPlacementView(state.placement, undefined, gameI18n.text);
  held.state = state;
  held.run = { kind: runKindOfSession(state), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck };
  return held.run;
};

export { maskedRun };
