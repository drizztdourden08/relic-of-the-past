/* @layer bridge-wasm @kind logic */
import { wasmGetRunSlot, wasmGetRunSlotHash } from '@rotp/game-core';
import { isLocked } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { setSlotEntry } from './set-slot-entry';

const sealLoadedState = (): void => {
  const { run } = useRunStore.getState();
  if (run === null || isLocked(run) || run.slot !== wasmGetRunSlot()) return;
  applyToRun({ kind: 'game-saved' });
  setSlotEntry(run.slot, { runId: run.id, fingerprint: wasmGetRunSlotHash() });
};

export { sealLoadedState };
