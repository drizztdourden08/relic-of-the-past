/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const loadRoomState = (p: string): Promise<unknown> => store.loadRoom(platformFiles(), p);

export { loadRoomState };
