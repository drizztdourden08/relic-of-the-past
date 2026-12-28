/* @layer bridge-wasm @kind logic */
import { applyRunEvent, isLocked, recoverRun } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { loadRun } from '../../storage/profile-data-store';
import { useRunStore } from '../../stores/run-store';
import { openRunFor } from './open-run-for';
import type { FileEntry } from './run-session.type';

const resumed = (stored: RunRecord, edited: boolean, at: number): RunRecord => {
  if (isLocked(stored)) return stored;
  const entered = applyRunEvent(recoverRun(stored), { kind: 'file-entered', at });
  return edited ? applyRunEvent(entered, { kind: 'mark', mark: 'save-edited', at }) : entered;
};

const runForSlot = async (file: FileEntry, at: number): Promise<RunRecord | null> => {
  const { index, profileId } = useRunStore.getState();
  const entry = index.slots[file.slot];
  const runId = entry?.runId ?? null;
  const stored = profileId === null || runId === null ? null : await loadRun(profileId, runId);
  if (stored !== null) return resumed(stored, entry?.fingerprint !== file.hash, at);
  return openRunFor(file, entry === undefined || runId !== null, at);
};

export { runForSlot };
