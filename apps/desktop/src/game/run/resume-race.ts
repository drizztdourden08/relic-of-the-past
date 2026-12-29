/* @layer bridge-wasm @kind logic */
import { isLocked } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { raceMismatchHere } from '@app/game/race/race-mismatch-here';
import { raceHold } from '@app/game/race/race-hold';
import { raceTamper } from '@app/game/race/race-tamper';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { useRaceLobbyStore } from '../../stores/race-lobby-store';
import { useRaceStore } from '../../stores/race-store';
import { activateRun } from './activate-run';
import { persistRun } from './persist-run';
import { raceRunOfProfile } from './race-run-of-profile';
import { raceWasChanged } from './race-was-changed';
import { startRaceFrom } from './start-race-from';
import { syncRuleMarks } from './sync-rule-marks';

const askReady = async ({ id, race, romFile }: Profile): Promise<void> => {
  if (race === undefined) return;
  const mismatch = await raceMismatchHere(id, race, romFile);
  useRaceStore.setState({ phase: 'ready', mismatch });
  const { profileId, state } = useRaceLobbyStore.getState();
  if (profileId === id && mismatch.length === 0 && state !== null && state.start !== null) startRaceFrom(state.start.localAt);
};

const goOn = async (profile: Profile, run: RunRecord, at: number): Promise<void> => {
  if (await raceWasChanged(profile, run)) raceTamper.note(profile.id);
  syncRuleMarks(at);
  await persistRun();
};

const resumeNow = async (profile: Profile): Promise<void> => {
  const at = Date.now();
  const run = await raceRunOfProfile(profile.id, at);
  if (run === null) return askReady(profile);
  await activateRun(run);
  if (!isLocked(run)) await goOn(profile, run, at);
  raceHold.releaseAt(isLocked(run) ? at : run.sittings[0]?.from ?? at);
};

const resumeRace = async (): Promise<void> => {
  const { active } = useProfilesStore.getState();
  if (active?.race === undefined) return;
  try {
    await resumeNow(active);
  } catch (error) {
    raceHold.release();
    throw error;
  }
};

export { resumeRace };
