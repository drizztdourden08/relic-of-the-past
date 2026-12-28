/* @layer electron-main @kind logic */
import { emit, getMainWindow, handle } from '@drizztdourden08/brock-electron/main';
import { bxelWatch } from './bxel-watch';
import { openInBxel } from './open-in-bxel';

const registerBxelHandlers = (): void => {
  handle('bxel:open', (_event, folder, fileName) => openInBxel(folder, fileName, (saved) => {
    const win = getMainWindow();
    if (win) emit(win, 'bxel:saved', folder, saved);
  }));

  handle('bxel:stop', () => {
    bxelWatch.stop();
    return Promise.resolve();
  });
};

export { registerBxelHandlers };
