/* @layer renderer-app @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const loadRoomGreeting = (p: string): Promise<unknown> => store.loadRoomGreeting(platformFiles(), p);

export { loadRoomGreeting };
