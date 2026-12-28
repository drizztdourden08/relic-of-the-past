/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '@rotp/game-core';
import { applyRunEvent, openRun } from '@rotp/run-record';
import type { RunIndex, RunRecord } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { buildRunSetup } from './build-run-setup';
import { makeRunId } from './make-run-id';
import type { FileEntry } from './run-session.type';

const isCopy = (index: RunIndex, file: FileEntry): boolean =>
  file.hash !== 0
  && Object.entries(index.slots).some(([slot, entry]) => Number(slot) !== file.slot && entry.fingerprint === file.hash);

const openRunFor = async (file: FileEntry, late: boolean, at: number): Promise<RunRecord | null> => {
  const { profileId, index } = useRunStore.getState();
  const settings = liveSettingsNow();
  if (profileId === null || settings === null) return null;
  const setup = await buildRunSetup(profileId, settings);
  const run = openRun({ id: makeRunId(), slot: file.slot, setup, at, late });
  return late && isCopy(index, file) ? applyRunEvent(run, { kind: 'mark', mark: 'copied', at }) : run;
};

export { openRunFor };
