/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { isRoundRunning } from '../prepared-round/is-round-running';
import { refuseRunAction } from './refuse-run-action';

const stateLoadRefused = (): boolean => {
  if (isRoundRunning()) {
    refuseRunAction('round-state');
    return true;
  }
  const settings = liveSettingsNow();
  if (settings === null || !settings.runTimerEnabled || settings.runSaveStatesAllowed) return false;
  refuseRunAction('state-load');
  return true;
};

export { stateLoadRefused };
