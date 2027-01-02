/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { usePlayLobbyStore } from '../../stores/play-lobby-store';
import { isRoundRunning } from '../prepared-round/is-round-running';
import { activeRace } from '../race/active-race';
import { currentRun } from '../randomizer-client/run-kind';

const mayOfferNewGame = (): boolean => {
  const settings = liveSettingsNow();
  const isSaveAllowed = settings !== null && (!settings.runTimerEnabled || settings.runSaveStatesAllowed);
  const isAlone = usePlayLobbyStore.getState().status === 'off' && !isRoundRunning() && activeRace() === undefined;
  return isSaveAllowed && isAlone && currentRun().kind === 'normal';
};

export { mayOfferNewGame };
