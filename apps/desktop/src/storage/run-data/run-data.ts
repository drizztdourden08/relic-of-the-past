/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { RunIndex, RunRecord, StateCountKind, StateCounts } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const runData = {
  loadIndex: (profileId: string): Promise<RunIndex> => store.loadRunIndex(platformFiles(), profileId),
  saveIndex: (profileId: string, index: RunIndex): Promise<void> => store.saveRunIndex(platformFiles(), profileId, index),
  load: (profileId: string, runId: string): Promise<RunRecord | null> => store.loadRun(platformFiles(), profileId, runId),
  save: (profileId: string, run: RunRecord): Promise<void> => store.saveRun(platformFiles(), profileId, run),
  loadStateCounts: (profileId: string): Promise<StateCounts> => store.loadStateCounts(platformFiles(), profileId),
  countState: (profileId: string, kind: StateCountKind, at: number): Promise<StateCounts> =>
    store.countStateUse(platformFiles(), profileId, kind, at),
};

export { runData };
