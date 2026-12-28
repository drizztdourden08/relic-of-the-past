/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { applyToRun } from './apply-to-run';
import { cheatsCanRun } from './cheats-can-run';

const syncRuleMarks = (at: number): void => {
  const settings = liveSettingsNow();
  if (settings === null) return;
  if (cheatsCanRun(settings)) applyToRun({ kind: 'mark', mark: 'cheats', at });
  if (settings.developerToolsEnabled) applyToRun({ kind: 'mark', mark: 'dev-tools', at });
};

export { syncRuleMarks };
