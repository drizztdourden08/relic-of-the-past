/* @layer bridge-wasm @kind logic */
import { applyRunEvent, recoverRun } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { giveUpRun } from './give-up-run';
import { storedRaceRun } from './stored-race-run';

const forfeitRace = async (profileId: string): Promise<void> => {
  const live = useRunStore.getState();
  if (live.profileId === profileId && live.run?.setup.race !== undefined) {
    giveUpRun();
    return;
  }
  const stored = await storedRaceRun.load(profileId);
  if (stored !== null) await storedRaceRun.save(profileId, applyRunEvent(recoverRun(stored), { kind: 'given-up', at: Date.now() }));
};

export { forfeitRace };
