/* @layer renderer-app @kind logic */
import { createBrowserSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { watchServerItems } from '@app/game/randomizer-client/server-gifts';

const rotpApSocket = (url: string): ArchipelagoSocket => {
  const socket = createBrowserSocket(url);
  const watch = watchServerItems();
  return {
    ...socket,
    onMessage: (listener) => socket.onMessage((text) => {
      watch(text);
      listener(text);
    }),
  };
};

export { rotpApSocket };
