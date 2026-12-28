/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { registerBxelHandlers } from '../bxel-link/ipc-handlers';

const bxelHandlers: HandlerGroup = {
  id: 'bxel',
  register: () => {
    registerBxelHandlers();
  },
};

export { bxelHandlers };
