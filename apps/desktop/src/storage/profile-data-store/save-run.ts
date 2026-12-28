/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { RunRecord } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const saveRun = (p: string, run: RunRecord): Promise<void> => store.saveRun(platformFiles(), p, run);

export { saveRun };
