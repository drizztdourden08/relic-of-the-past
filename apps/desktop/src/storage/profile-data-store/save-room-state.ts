/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const saveRoomState = (p: string, room: unknown): Promise<void> => store.saveRoom(platformFiles(), p, room);

export { saveRoomState };
