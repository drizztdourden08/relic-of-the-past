/* @layer electron-main @kind logic */
import type { BrowserWindow } from 'electron';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { PAGE_ANSWER_MS } from './end-in-time.constants';
import { helperProcesses } from './helper-processes';

const running = new WeakMap<BrowserWindow, NodeJS.Timeout>();

const closeWithoutPage = (win: BrowserWindow, ctx: MainContext): void => {
  if (win.isDestroyed()) return;
  ctx.log('The page did not answer in time, its window is closed without it', 'warn');
  win.destroy();
};

const lift = (win: BrowserWindow): void => {
  clearTimeout(running.get(win));
  running.delete(win);
};

const set = (win: BrowserWindow, ctx: MainContext): void => {
  lift(win);
  helperProcesses.note();
  running.set(win, setTimeout(() => closeWithoutPage(win, ctx), PAGE_ANSWER_MS));
};

const setAll = (wins: readonly BrowserWindow[], ctx: MainContext): void => {
  setTimeout(() => wins.forEach((win) => closeWithoutPage(win, ctx)), PAGE_ANSWER_MS);
};

const closeLimit = { set, setAll, lift };

export { closeLimit };
