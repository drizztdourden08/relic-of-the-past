/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { registerHomeLinkHandlers } from '../home-link/ipc-handlers';

const homeLinkHandlers: HandlerGroup = {
  id: 'home-link',
  register: (ctx) => {
    registerHomeLinkHandlers(ctx);
  },
};

export { homeLinkHandlers };
