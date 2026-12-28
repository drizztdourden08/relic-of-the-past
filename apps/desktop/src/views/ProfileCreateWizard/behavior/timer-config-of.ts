/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const timerConfigOf = (values: ProfileWizardValues): Partial<GameSettings> => ({
  runTimerEnabled: values.runTimer,
  runSaveStatesAllowed: values.runSaveStates,
  runLoadPenaltySeconds: values.runLoadPenalty,
  runTurboAllowed: values.runTurbo,
  runCheatsAllowed: values.runCheats,
});

export { timerConfigOf };
