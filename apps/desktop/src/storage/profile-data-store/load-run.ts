/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { RunRecord } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const loadRun = (p: string, runId: string): Promise<RunRecord | null> => store.loadRun(platformFiles(), p, runId);

export { loadRun };
