/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { StateCounts } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const loadStateCounts = (p: string): Promise<StateCounts> => store.loadStateCounts(platformFiles(), p);

export { loadStateCounts };
