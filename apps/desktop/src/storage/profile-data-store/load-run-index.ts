/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { RunIndex } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const loadRunIndex = (p: string): Promise<RunIndex> => store.loadRunIndex(platformFiles(), p);

export { loadRunIndex };
