/* @layer bridge-wasm @kind logic */
import { applyRunEvent } from '@rotp/run-record';
import type { RunEvent } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';

const applyToRun = (event: RunEvent): void => {
  const { run } = useRunStore.getState();
  if (run !== null) useRunStore.setState({ run: applyRunEvent(run, event) });
};

export { applyToRun };
