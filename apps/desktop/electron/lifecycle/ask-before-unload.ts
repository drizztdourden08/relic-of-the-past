/* @layer electron-main @kind logic */
import { dialog } from 'electron';
import type { BrowserWindow } from 'electron';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { rotpAutomationFlags } from '../automation/rotp-automation-flags';
import { mainText } from '../lib/main-text';
import { closeLimit } from './end-in-time';

const leaves = (win: BrowserWindow): boolean => {
  if (rotpAutomationFlags.isHeadlessLaunch()) return true;
  const answer = dialog.showMessageBoxSync(win, {
    type: 'warning',
    message: mainText(msg('main:unsaved.message')),
    detail: mainText(msg('main:unsaved.detail')),
    buttons: [mainText(msg('main:unsaved.stay')), mainText(msg('main:unsaved.leave'))],
    defaultId: 0,
    cancelId: 0,
    noLink: true,
  });
  return answer === 1;
};

const askBeforeUnload = (win: BrowserWindow, ctx: MainContext): void => {
  win.webContents.on('will-prevent-unload', (event) => {
    closeLimit.lift(win);
    if (!leaves(win)) return;
    event.preventDefault();
    closeLimit.set(win, ctx);
  });
};

export { askBeforeUnload };
