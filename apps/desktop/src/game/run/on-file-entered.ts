/* @layer bridge-wasm @kind logic */
import { isLocked } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { activateRun } from './activate-run';
import { applyToRun } from './apply-to-run';
import { closeActiveRun } from './close-active-run';
import { persistRun } from './persist-run';
import { runForSlot } from './run-for-slot';
import type { FileEntry } from './run-session.type';
import { setSlotEntry } from './set-slot-entry';
import { syncRuleMarks } from './sync-rule-marks';

const reenter = (file: FileEntry, at: number): void => {
  const known = useRunStore.getState().index.slots[file.slot]?.fingerprint;
  applyToRun({ kind: 'file-entered', at });
  if (known !== file.hash) applyToRun({ kind: 'mark', mark: 'save-edited', at });
};

const onFileEntered = async (file: FileEntry, at: number): Promise<void> => {
  const { run } = useRunStore.getState();
  if (run !== null && run.slot === file.slot && !isLocked(run)) {
    reenter(file, at);
  } else {
    if (run !== null) await closeActiveRun(at);
    await activateRun(await runForSlot(file, at));
  }
  const active = useRunStore.getState().run;
  if (active === null) return;
  setSlotEntry(file.slot, { runId: active.id, fingerprint: file.hash });
  syncRuleMarks(at);
  await persistRun();
};

export { onFileEntered };
