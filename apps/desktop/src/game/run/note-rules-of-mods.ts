/* @layer bridge-wasm @kind logic */
import { runJobNow } from './run-job-now';
import { runSession } from './run-session';
import { syncRuleMarks } from './sync-rule-marks';

const noteRulesOfMods = (): void => {
  if (runSession.on) runJobNow((at) => { syncRuleMarks(at); });
};

export { noteRulesOfMods };
