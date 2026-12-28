/* @layer bridge-wasm @kind logic */
import { useRunStore } from '../../stores/run-store';
import { persistRecord } from './persist-record';

const persistRun = (): Promise<void> => {
  const { run } = useRunStore.getState();
  return run === null ? Promise.resolve() : persistRecord(run);
};

export { persistRun };
