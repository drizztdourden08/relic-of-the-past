/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const savePlayTime = (p: string, ms: number): Promise<void> => store.savePlayTime(platformFiles(), p, ms);

export { savePlayTime };
