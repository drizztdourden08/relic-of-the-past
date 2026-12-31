/* @layer renderer-app @kind logic */
import { store } from '@rotp/game-core';
import { platformFiles } from '../platform-files';

const saveRoomGreeting = (p: string, greeting: unknown): Promise<void> => store.saveRoomGreeting(platformFiles(), p, greeting);

export { saveRoomGreeting };
