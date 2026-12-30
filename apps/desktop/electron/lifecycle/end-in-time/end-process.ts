/* @layer electron-main @kind logic */
import { session } from 'electron';
import type { App } from 'electron';
import { STORAGE_WRITE_MS } from './end-in-time.constants';
import { helperProcesses } from './helper-processes';

const holdForStorage = (): void => {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT)), 0, 0, STORAGE_WRITE_MS);
};

const endProcess = (app: App): void => {
  const state = { startsAgain: false };
  const relaunch = app.relaunch.bind(app);
  app.relaunch = (options) => {
    state.startsAgain = true;
    relaunch(options);
  };
  app.once('will-quit', () => {
    session.defaultSession.flushStorageData();
    helperProcesses.add();
    app.once('quit', () => {
      if (state.startsAgain) return;
      holdForStorage();
      helperProcesses.end();
      process.kill(process.pid, 'SIGKILL');
    });
  });
};

export { endProcess };
