/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { RunIndex } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const saveRunIndex = (p: string, index: RunIndex): Promise<void> => store.saveRunIndex(platformFiles(), p, index);

export { saveRunIndex };
