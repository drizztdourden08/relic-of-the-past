/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { openRun, RACE_COUNTDOWN_MS } from '@rotp/run-record';
import { raceHold } from '@app/game/race/race-hold';
import { useRunStore } from '../../stores/run-store';
import { activateRun } from './activate-run';
import { buildRunSetup } from './build-run-setup';
import { makeRunId } from './make-run-id';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';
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

const startRace = (): void => {
  runJobNow((at) => startRaceAt(at + RACE_COUNTDOWN_MS));
};

const startRaceFrom = (startsAt: number): void => {
  runJobNow(() => startRaceAt(Math.round(startsAt)));
};

export { startRace, startRaceFrom };
