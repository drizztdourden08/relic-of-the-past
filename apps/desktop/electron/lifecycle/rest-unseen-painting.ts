/* @layer electron-main @kind logic */
import type { App } from 'electron';

const restUnseenPainting = (app: App): void => {
  app.on('web-contents-created', (_event, contents) => {
    if (contents.isOffscreen()) contents.stopPainting();
  });
};

export { restUnseenPainting };
