/* @layer electron-main @kind logic */
import type { BrowserWindow } from 'electron';
import { closeLimit } from './close-limit';

const closeInTime = (win: BrowserWindow): void => {
  win.on('close', (event) => {
    setImmediate(() => {
      if (!event.defaultPrevented && !win.isDestroyed()) closeLimit.set(win);
    });
  });
};

export { closeInTime };
