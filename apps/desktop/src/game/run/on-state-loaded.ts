/* @layer bridge-wasm @kind logic */
import { wasmRunClockResync } from '@rotp/game-core';
import type { StateStampRun } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { sealLoadedState } from './seal-loaded-state';
import { switchToStampedRun } from './switch-to-stamped-run';
import { syncRuleMarks } from './sync-rule-marks';

const onStateLoaded = async (stamp: StateStampRun | undefined, at: number): Promise<void> => {
  const { run } = useRunStore.getState();
  if (run !== null && (stamp?.id === run.id || run.setup.race !== undefined)) {
    applyToRun({ kind: 'resumed', at });
    applyToRun({ kind: 'state-loaded', at, splits: stamp?.splits ?? [] });
  } else {
    await switchToStampedRun(stamp, at);
  }
  sealLoadedState();
  syncRuleMarks(at);
  wasmRunClockResync();
  await persistRun();
};

export { onStateLoaded };
