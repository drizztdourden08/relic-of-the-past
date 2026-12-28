/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { refuseRunAction } from './refuse-run-action';

const turboRefused = (): boolean => {
  const settings = liveSettingsNow();
  if (settings === null || !settings.runTimerEnabled || settings.runTurboAllowed) return false;
  refuseRunAction('turbo');
  return true;
};

export { turboRefused };
