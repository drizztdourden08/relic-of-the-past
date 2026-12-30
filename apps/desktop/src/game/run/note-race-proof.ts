/* @layer bridge-wasm @kind logic */
import { useRunStore } from '../../stores/run-store';
import { checkRaceProof } from '../race-proof';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';

const noteRaceProof = async (): Promise<void> => {
  const id = useRunStore.getState().run?.id;
  const proof = await checkRaceProof();
  if (proof === null) return;
  runJobNow(async () => {
    const { run } = useRunStore.getState();
    if (run === null || run.id !== id) return;
    useRunStore.setState({ run: { ...run, proof } });
    await persistRun();
  });
};

export { noteRaceProof };
