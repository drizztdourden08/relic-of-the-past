/* @layer bridge-wasm @kind logic */
import { createLiveSettings } from '@drizztdourden08/brock-port-kit/renderer';
import type { GameSettings } from '@rotp/features';
import { primeLiveSettings } from '@rotp/game-core';
import { log } from '../../log-bus';
import { setSettingsStoryGates } from '../story-gates';
import { applyLiveSettings } from './apply-live-settings';
import { currentCoreCalls } from './current-core-calls';
import { pushHapticChoice } from './push-haptic-choice';

const liveSettings = createLiveSettings<GameSettings>({ calls: currentCoreCalls, apply: applyLiveSettings });

const pushLiveSettings = (settings: GameSettings): boolean => {
  pushHapticChoice(settings);
  setSettingsStoryGates(settings.vanillaSafe);
  try {
    if (liveSettings.push(settings)) return true;
  } catch (e) {
    log.app(`Live settings push failed: ${e}`, 'error');
  }
  primeLiveSettings(settings);
  return false;
};

export { pushLiveSettings };
