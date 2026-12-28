/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { refuseRunAction } from './refuse-run-action';

const stateLoadRefused = (): boolean => {
  const settings = liveSettingsNow();
  if (settings === null || !settings.runTimerEnabled || settings.runSaveStatesAllowed) return false;
  refuseRunAction('state-load');
  return true;
};

export { stateLoadRefused };
