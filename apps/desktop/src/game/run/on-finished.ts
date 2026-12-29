/* @layer bridge-wasm @kind logic */
import { FINISH_EVENT, isLocked, splitsForEvent } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { noteRaceProof } from './note-race-proof';
import { persistRun } from './persist-run';

const onFinished = async (at: number): Promise<void> => {
  const { run } = useRunStore.getState();
  if (run === null || isLocked(run)) return;
  splitsForEvent(run, FINISH_EVENT).forEach((id) => { applyToRun({ kind: 'split', id, at }); });
  applyToRun({ kind: 'finished', at });
  await persistRun();
  void noteRaceProof();
};

export { onFinished };
