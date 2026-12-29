/* @layer bridge-wasm @kind logic */
import { isLocked } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { activateRun } from './activate-run';
import { applyToRun } from './apply-to-run';
import { closeActiveRun } from './close-active-run';
import { isCopy } from './is-copy';
import { persistRun } from './persist-run';
import { runForSlot } from './run-for-slot';
import type { FileEntry } from './run-session.type';
import { setSlotEntry } from './set-slot-entry';
import { syncRuleMarks } from './sync-rule-marks';

const reenter = (file: FileEntry, at: number): void => {
  const { index } = useRunStore.getState();
  const entry = index.slots[file.slot];
  const isNewFile = entry?.runId === null;
  applyToRun({ kind: 'file-entered', at, slot: file.slot });
  if (isNewFile || entry?.fingerprint === file.hash) return;
  applyToRun({ kind: 'mark', mark: isCopy(index, file) ? 'copied' : 'save-edited', at });
};

const onFileEntered = async (file: FileEntry, at: number): Promise<void> => {
  const { run } = useRunStore.getState();
  const isRace = run?.setup.race !== undefined;
  if (isRace && isLocked(run)) return;
  if (run !== null && (isRace || run.slot === file.slot) && !isLocked(run)) {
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
