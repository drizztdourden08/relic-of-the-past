/* @layer bridge-wasm @kind logic */
import { eventIdOfCode, splitsForEvent } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';

const onStory = async ({ code, held }: { code: number; held: boolean }, at: number): Promise<void> => {
  const { run } = useRunStore.getState();
  const event = eventIdOfCode(code);
  if (run === null || event === null) return;
  const ids = splitsForEvent(run, event);
  if (ids.length === 0) return;
  ids.forEach((id) => { applyToRun({ kind: 'split', id, at, held }); });
  await persistRun();
};

export { onStory };
