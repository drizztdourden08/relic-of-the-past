/* @layer electron-main @kind logic */
import { emit, getMainWindow } from '@drizztdourden08/brock-electron/main';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { askHome } from './ask-home';
import { createHomeSockets } from './create-home-sockets';

const registerHomeLinkHandlers = ({ handle }: Pick<MainContext, 'handle'>): void => {
  const watched = new WeakSet<object>();
  const sockets = createHomeSockets((event) => {
    const win = getMainWindow();
    if (win) emit(win, 'homeLink:event', event);
  });

  handle('homeLink:ask', (_event, host) => askHome(host));

  handle('homeLink:open', ({ sender }, request) => {
    if (!watched.has(sender)) {
      watched.add(sender);
      sender.on('did-start-loading', sockets.closeAll);
    }
    void sockets.open(request);
    return Promise.resolve();
  });

  handle('homeLink:send', (_event, id, text) => {
    sockets.send(id, text);
    return Promise.resolve();
  });

  handle('homeLink:close', (_event, id) => {
    sockets.close(id);
    return Promise.resolve();
  });
};

export { registerHomeLinkHandlers };
