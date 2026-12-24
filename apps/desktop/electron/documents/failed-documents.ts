/* @layer electron-main @kind logic */
import { emit, getMainWindow } from '@drizztdourden08/brock-electron/main';
import type { FailedDocument } from '@app/ipc';

let waiting: FailedDocument[] = [];

const failedDocuments = {
  report: (failed: FailedDocument): void => {
    waiting.push(failed);
    const win = getMainWindow();
    if (win) emit(win, 'documents:failed');
  },
  take: (): FailedDocument[] => {
    const taken = waiting;
    waiting = [];
    return taken;
  },
};

export { failedDocuments };
