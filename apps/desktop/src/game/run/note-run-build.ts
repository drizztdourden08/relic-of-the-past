/* @layer bridge-wasm @kind logic */
import type { RunRecord } from '@rotp/run-record';
import { programBuild } from '../../build-code';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';

const noteRunBuild = async ({ id }: RunRecord): Promise<void> => {
  const build = await programBuild();
  if (build === null) return;
  runJobNow((at) => {
    const { run } = useRunStore.getState();
    if (run?.id !== id) return undefined;
    applyToRun({ kind: 'build', build, at });
    return useRunStore.getState().run === run ? undefined : persistRun();
  });
};

export { noteRunBuild };
