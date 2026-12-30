/* @layer bridge-wasm @kind logic */
import { applyRunEvent, isLocked, recoverRun } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { noteRaceProof } from './note-race-proof';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';
import { storedRaceRun } from './stored-race-run';

const ended = (run: RunRecord, at: number): RunRecord =>
  applyRunEvent(applyRunEvent(run, { kind: 'mark', mark: 'race-ended', at }), { kind: 'given-up', at });

const endLive = (at: number): void => runJobNow(async () => {
  const { run } = useRunStore.getState();
  if (run?.setup.race === undefined || isLocked(run)) return;
  useRunStore.setState({ run: ended(run, at) });
  await persistRun();
  void noteRaceProof();
});

const endRace = async (profileId: string, at: number): Promise<void> => {
  const { profileId: playing, run } = useRunStore.getState();
  if (playing === profileId && run?.setup.race !== undefined) {
    endLive(at);
    return;
  }
  const stored = await storedRaceRun.load(profileId);
  if (stored !== null && !isLocked(stored)) await storedRaceRun.save(profileId, ended(recoverRun(stored), at));
};

export { endRace };
