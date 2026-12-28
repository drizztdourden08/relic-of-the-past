/* @layer bridge-wasm @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { GameSettings } from '@rotp/features';
import { useRunStore } from '../../stores/run-store';
import { runJobNow } from './run-job-now';
import { setRunClock } from './set-run-clock';
import { syncRuleMarks } from './sync-rule-marks';

const syncRunClockSetting = (settings: GameSettings): void => {
  const { profileId } = useRunStore.getState();
  if (profileId === null || useProfilesStore.getState().active?.id !== profileId) return;
  setRunClock(settings.runTimerEnabled);
  if (settings.runTimerEnabled) runJobNow((at) => { syncRuleMarks(at); });
};

export { syncRunClockSetting };
