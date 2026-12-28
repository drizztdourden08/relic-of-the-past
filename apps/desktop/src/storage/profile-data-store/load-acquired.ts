/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const loadAcquired = (p: string): Promise<unknown> => store.loadAcquired(platformFiles(), p);

export { loadAcquired };
