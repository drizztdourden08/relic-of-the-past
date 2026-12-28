/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { refuseRunAction } from './refuse-run-action';

const stateSaveRefused = (): boolean => {
  const settings = liveSettingsNow();
  if (settings === null || !settings.runTimerEnabled || settings.runSaveStatesAllowed) return false;
  refuseRunAction('state-save');
  return true;
};

export { stateSaveRefused };
