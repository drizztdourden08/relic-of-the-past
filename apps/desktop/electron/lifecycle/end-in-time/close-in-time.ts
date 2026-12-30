/* @layer electron-main @kind logic */
import { BrowserWindow } from 'electron';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { closeLimit } from './close-limit';

const closeInTime = (win: BrowserWindow, ctx: MainContext): void => {
  win.on('close', (event) => {
    setImmediate(() => {
      if (!event.defaultPrevented && !win.isDestroyed()) closeLimit.set(win, ctx);
    });
  });
  win.on('closed', () => closeLimit.setAll(BrowserWindow.getAllWindows(), ctx));
};

export { closeInTime };
