/* @layer bridge-wasm @kind logic */
import { isLocked } from '@rotp/run-record';
import { wasmGetRunSlot } from '@rotp/game-core';
import { useRunStore } from '../../stores/run-store';
import { saveProof } from '../race-proof';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { setSlotEntry } from './set-slot-entry';

const onSaved = async (hash: number): Promise<void> => {
  const { run } = useRunStore.getState();
  if (run === null || isLocked(run) || run.slot !== wasmGetRunSlot()) return;
  applyToRun({ kind: 'game-saved' });
  setSlotEntry(run.slot, { runId: run.id, fingerprint: hash });
  await persistRun();
  await saveProof();
};

export { onSaved };
