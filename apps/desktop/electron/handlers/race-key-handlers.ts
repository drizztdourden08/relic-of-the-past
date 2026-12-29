/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { registerRaceKeyHandlers } from '../race-keys/ipc-handlers';

const raceKeyHandlers: HandlerGroup = {
  id: 'race-keys',
  register: (ctx) => {
    registerRaceKeyHandlers(ctx);
  },
};

export { raceKeyHandlers };
