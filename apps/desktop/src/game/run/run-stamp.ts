/* @layer bridge-wasm @kind logic */
import { isLocked } from '@rotp/run-record';
import type { StateStampRun } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';

const runStamp = (): StateStampRun | undefined => {
  const { run } = useRunStore.getState();
  if (run === null || isLocked(run)) return undefined;
  return { id: run.id, splits: run.taken.map(({ id }) => id) };
};

export { runStamp };
