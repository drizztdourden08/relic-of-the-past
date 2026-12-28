/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import type { RunRules } from '@rotp/run-record';
import { MS_PER_SECOND } from './run.constants';

const runRulesOf = (settings: GameSettings): RunRules => ({
  saveStates: settings.runSaveStatesAllowed,
  loadPenaltyMs: Math.max(0, Math.round(settings.runLoadPenaltySeconds)) * MS_PER_SECOND,
  turbo: settings.runTurboAllowed,
  cheats: settings.runCheatsAllowed,
});

export { runRulesOf };
