/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { registerBuildCodeHandlers } from '../build-code/ipc-handlers';

const buildCodeHandlers: HandlerGroup = {
  id: 'build-code',
  register: (ctx) => {
    registerBuildCodeHandlers(ctx);
  },
};

export { buildCodeHandlers };
