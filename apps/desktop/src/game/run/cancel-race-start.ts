/* @layer bridge-wasm @kind logic */
import { raceHold } from '@app/game/race/race-hold';
import { runData } from '../../storage/run-data';
import { useRunStore } from '../../stores/run-store';
import { runJobNow } from './run-job-now';

const dropRace = async (at: number): Promise<void> => {
  const { profileId, run, index } = useRunStore.getState();
  if (profileId === null || run?.setup.race === undefined || at >= (run.sittings[0]?.from ?? 0)) return;
  raceHold.wait();
  const next = { ...index, runs: index.runs.filter(({ id }) => id !== run.id) };
  useRunStore.setState({ run: null, best: null, index: next });
  await runData.saveIndex(profileId, next);
};

const cancelRaceStart = (): void => {
  runJobNow(dropRace);
};

export { cancelRaceStart };
