/* @layer bridge-wasm @kind logic */
import { disarmSeenEvents } from '@rotp/game-core';
import { NOTHING_TOLD, useToldStore } from '@app/stores/told-store';
import { toldRoundState } from './told-round-state';

const stopTelling = (): void => {
  const { round } = toldRoundState;
  if (round === null) return;
  round.stops.forEach((stop) => stop());
  toldRoundState.round = null;
  disarmSeenEvents();
  useToldStore.getState().open(null, NOTHING_TOLD);
};

export { stopTelling };
