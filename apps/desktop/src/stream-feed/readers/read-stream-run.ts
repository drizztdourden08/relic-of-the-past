/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { useRunStore } from '@app/stores/run-store';
import { seedOfRun } from '@app/views/RunCardDialog/behavior/seed-of-run';
import { cardForStream } from './card-for-stream';

const readStreamRun = (): StreamSlices['run'] => {
  const { run, enabled } = useRunStore.getState();
  return { card: enabled && run !== null ? cardForStream({ run, seed: seedOfRun(run), face: 'run' }) : null };
};

export { readStreamRun };
