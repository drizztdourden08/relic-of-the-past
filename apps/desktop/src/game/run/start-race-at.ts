/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { openRun } from '@rotp/run-record';
import { raceHold } from '@app/game/race/race-hold';
import { useRunStore } from '../../stores/run-store';
import { activateRun } from './activate-run';
import { buildRunSetup } from './build-run-setup';
import { makeRunId } from './make-run-id';
import { persistRun } from './persist-run';
import { syncRuleMarks } from './sync-rule-marks';

const startRaceAt = async (startsAt: number): Promise<void> => {
  const { profileId, run } = useRunStore.getState();
  const settings = liveSettingsNow();
  if (profileId === null || run !== null || settings === null) return;
  const setup = await buildRunSetup(profileId, settings);
  await activateRun(openRun({ id: makeRunId(), slot: 0, setup, at: startsAt, late: false }));
  syncRuleMarks(startsAt);
  await persistRun();
  raceHold.releaseAt(startsAt);
};

export { startRaceAt };
