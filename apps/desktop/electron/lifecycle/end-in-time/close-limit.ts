/* @layer electron-main @kind logic */
import type { BrowserWindow } from 'electron';
import { PAGE_ANSWER_MS } from './end-in-time.constants';

const running = new WeakMap<BrowserWindow, NodeJS.Timeout>();

const closeWithoutPage = (win: BrowserWindow): void => {
  if (win.isDestroyed()) return;
  console.warn('[main] the page did not answer in time, its window is closed without it');
  win.destroy();
};

const lift = (win: BrowserWindow): void => {
  clearTimeout(running.get(win));
  running.delete(win);
};

const set = (win: BrowserWindow): void => {
  lift(win);
  running.set(win, setTimeout(() => closeWithoutPage(win), PAGE_ANSWER_MS));
};

const closeLimit = { set, lift };

export { closeLimit };
