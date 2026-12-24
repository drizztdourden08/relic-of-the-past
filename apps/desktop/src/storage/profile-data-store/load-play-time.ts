/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const loadPlayTime = (p: string): Promise<number> => store.loadPlayTime(platformFiles(), p);

export { loadPlayTime };
