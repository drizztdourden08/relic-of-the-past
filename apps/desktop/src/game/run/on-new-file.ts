/* @layer bridge-wasm @kind logic */
import { applyRunEvent } from '@rotp/run-record';
import type { RunSlot } from '@rotp/run-record';
import { loadRun } from '../../storage/profile-data-store';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRecord } from './persist-record';
import { persistRun } from './persist-run';
import { saveIndexNow } from './save-index-now';
import { setSlotEntry } from './set-slot-entry';

const giveUpStored = async (runId: string, at: number): Promise<void> => {
  const { profileId } = useRunStore.getState();
  const stored = profileId === null ? null : await loadRun(profileId, runId);
  if (stored !== null) await persistRecord(applyRunEvent(stored, { kind: 'given-up', at }));
};

const onNewFile = async (slot: RunSlot, at: number): Promise<void> => {
  const { run, index } = useRunStore.getState();
  const runId = index.slots[slot]?.runId ?? null;
  if (run !== null && run.slot === slot) {
    applyToRun({ kind: 'given-up', at });
    await persistRun();
  } else if (runId !== null) {
    await giveUpStored(runId, at);
  }
  setSlotEntry(slot, { runId: null, fingerprint: 0 });
  await saveIndexNow();
};

export { onNewFile };
