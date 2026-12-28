/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { useRunStore } from '../../stores/run-store';
import { runJobNow } from './run-job-now';
import { setRunClock } from './set-run-clock';
import { syncRuleMarks } from './sync-rule-marks';

const syncRunClockSetting = (settings: GameSettings): void => {
  if (useRunStore.getState().profileId === null) return;
  setRunClock(settings.runTimerEnabled);
  if (settings.runTimerEnabled) runJobNow((at) => { syncRuleMarks(at); });
};

export { syncRunClockSetting };
