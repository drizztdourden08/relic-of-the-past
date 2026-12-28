/* @layer bridge-wasm @kind logic */
import { createLiveSettings } from '@drizztdourden08/brock-port-kit/renderer';
import type { GameSettings } from '@rotp/features';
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
    return liveSettings.push(settings);
  } catch (e) {
    log.app(`Live settings push failed: ${e}`, 'error');
    return false;
  }
};

export { pushLiveSettings };
