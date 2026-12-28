/* @layer bridge-wasm @kind constants */
import type { GameSettings } from '@rotp/features';

const RUN_TIMER_DEFAULTS: Pick<
  GameSettings,
  'runTimerEnabled' | 'runSaveStatesAllowed' | 'runLoadPenaltySeconds' | 'runTurboAllowed' | 'runCheatsAllowed'
> = {
  runTimerEnabled: true,
  runSaveStatesAllowed: true,
  runLoadPenaltySeconds: 0,
  runTurboAllowed: true,
  runCheatsAllowed: true,
};

export { RUN_TIMER_DEFAULTS };
