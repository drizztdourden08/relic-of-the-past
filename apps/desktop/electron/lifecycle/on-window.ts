/* @layer electron-main @kind logic */
import type { BrowserWindow } from 'electron';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { registerDevicePermissions } from '../input';
import { askBeforeUnload } from './ask-before-unload';
import { closeInTime } from './end-in-time';
import { keepSavedFullscreen } from './keep-saved-fullscreen';

const forwardDumpLayersConsole = (win: BrowserWindow): void => {
  if (!process.argv.some((arg) => arg.startsWith('--dump-layers='))) return;
  win.webContents.on('console-message', (event) => {
    console.log(`[renderer] ${event.message}`);
  });
};

const onWindow = (win: BrowserWindow, ctx: MainContext): void => {
  forwardDumpLayersConsole(win);
  registerDevicePermissions(win);
  askBeforeUnload(win, ctx);
  closeInTime(win, ctx);
  keepSavedFullscreen(win, process.argv);
};

export { onWindow };
