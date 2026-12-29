/* @layer bridge-wasm @kind logic */
import { isLocked } from '@rotp/run-record';
import { wasmGetRunSlotHash, wasmRunClockResync } from '@rotp/game-core';
import { useRunStore } from '../../stores/run-store';
import { activateRun } from './activate-run';
import { applyToRun } from './apply-to-run';
import { noteRaceProof } from './note-race-proof';
import { openRunFor } from './open-run-for';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';
import { setSlotEntry } from './set-slot-entry';
import { syncRuleMarks } from './sync-rule-marks';

const giveUpNow = async (at: number): Promise<void> => {
  const { run } = useRunStore.getState();
  if (run === null || isLocked(run)) return;
  const wasPlaying = run.status === 'running';
  applyToRun({ kind: 'given-up', at });
  await persistRun();
  void noteRaceProof();
  if (run.setup.race !== undefined) return;
  const next = await openRunFor({ slot: run.slot, hash: wasmGetRunSlotHash() }, true, at);
  if (next === null) return;
  await activateRun(next);
  if (!wasPlaying) applyToRun({ kind: 'closed', at });
  setSlotEntry(run.slot, { runId: next.id, fingerprint: useRunStore.getState().index.slots[run.slot]?.fingerprint ?? 0 });
  syncRuleMarks(at);
  wasmRunClockResync();
  await persistRun();
};

const giveUpRun = (): void => {
  runJobNow(giveUpNow);
};

export { giveUpRun };
