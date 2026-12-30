/* @layer renderer-lib @kind logic */
import { getSessionState, namedPlacementView, runKindOfSession } from '@app/game/randomizer-client';
import { itemsHidden, tellsNow } from '@app/game/told';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { gameI18n } from '@app/shell/game-locale';
import type { HeldRun } from '../stream-feed.type';

const held: HeldRun = { state: null, streaming: false, tells: 'everything', run: {} };

const shownRun = (): HeldRun['run'] => {
  const state = getSessionState();
  const streaming = streamerModeOn();
  const tells = tellsNow();
  if (held.state === state && held.streaming === streaming && held.tells === tells) return held.run;
  const view = namedPlacementView(state.placement, streaming ? undefined : state.foreignOwners, gameI18n.text);
  held.state = state;
  held.streaming = streaming;
  held.tells = tells;
  held.run = itemsHidden({
    kind: runKindOfSession(state), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck, itemPictures: view.pictureByCheck,
  }, tells);
  return held.run;
};

export { shownRun };
