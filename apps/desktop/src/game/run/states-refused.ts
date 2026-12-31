/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { isRoundRunning } from '../prepared-round/is-round-running';
import { isSeedMissing } from '../room-seed/is-seed-missing';
import { refuseRunAction } from './refuse-run-action';

const statesRefused = (kind: 'state-save' | 'state-load'): boolean => {
  if (isRoundRunning()) {
    refuseRunAction('round-state');
    return true;
  }
  if (kind === 'state-save' && isSeedMissing()) {
    refuseRunAction('seed-missing');
    return true;
  }
  const settings = liveSettingsNow();
  if (settings === null || !settings.runTimerEnabled || settings.runSaveStatesAllowed) return false;
  refuseRunAction(kind);
  return true;
};

export { statesRefused };
