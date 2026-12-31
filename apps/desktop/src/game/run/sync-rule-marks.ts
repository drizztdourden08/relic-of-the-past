/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { raceTamper } from '@app/game/race/race-tamper';
import { rulesNow } from '@app/mods/rules/rules-now';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { cheatsCanRun } from './cheats-can-run';

const syncRuleMarks = (at: number): void => {
  const settings = liveSettingsNow();
  if (settings === null) return;
  const { profileId } = useRunStore.getState();
  if (profileId !== null && raceTamper.take(profileId)) applyToRun({ kind: 'mark', mark: 'rules-changed', at });
  if (cheatsCanRun(settings)) applyToRun({ kind: 'mark', mark: 'cheats', at });
  if (rulesNow.running !== null) applyToRun({ kind: 'mark', mark: 'mods', at });
  if (settings.developerToolsEnabled) applyToRun({ kind: 'mark', mark: 'dev-tools', at });
};

export { syncRuleMarks };
