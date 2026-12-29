/* @layer bridge-wasm @kind logic */
import type { RunRecord } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { loadBestRun } from './load-best-run';
import { noteRunBuild } from './note-run-build';

const activateRun = async (run: RunRecord | null): Promise<void> => {
  useRunStore.setState({ run, best: null });
  if (run === null) return;
  void noteRunBuild(run);
  useRunStore.setState({ best: await loadBestRun(run) });
};

export { activateRun };
