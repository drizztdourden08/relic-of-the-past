/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const saveAcquired = (p: string, record: unknown): Promise<void> => store.saveAcquired(platformFiles(), p, record);

export { saveAcquired };
