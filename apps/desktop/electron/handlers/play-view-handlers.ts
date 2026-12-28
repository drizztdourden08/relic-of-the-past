/* @layer electron-main @kind logic */
import { handle } from '@drizztdourden08/brock-electron/main';
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import type { PlayViewRequest } from '@app/ipc';
import { capturePlayView } from './capture-play-view';

const playViewHandlers: HandlerGroup = {
  id: 'playView',
  register: () => {
    handle('playView:capture', (event, request: PlayViewRequest) => capturePlayView(event.sender, request));
  },
};

export { playViewHandlers };
