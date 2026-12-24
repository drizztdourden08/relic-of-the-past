/* @layer electron-main @kind logic */
import { emit, getMainWindow } from '@drizztdourden08/brock-electron/main';

const announceMarks = (): void => {
  const win = getMainWindow();
  if (win) emit(win, 'assets:marked');
};

export { announceMarks };
