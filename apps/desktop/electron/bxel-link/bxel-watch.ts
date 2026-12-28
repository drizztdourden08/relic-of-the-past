/* @layer electron-main @kind logic */
import { watch } from 'fs';
import type { FSWatcher } from 'fs';
import { bxelFolder } from './bxel-folder';
import { SETTLE_MS } from './bxel-link.constants';

const current: { watcher: FSWatcher | null; timer: NodeJS.Timeout | undefined } = { watcher: null, timer: undefined };

const stop = (): void => {
  clearTimeout(current.timer);
  current.watcher?.close();
  current.watcher = null;
};

const start = (dir: string, onSaved: (fileName: string) => void): void => {
  stop();
  const watcher = watch(dir, { persistent: false }, (_signal, name) => {
    if (!bxelFolder.isSprite(name)) return;
    clearTimeout(current.timer);
    current.timer = setTimeout(() => onSaved(name), SETTLE_MS);
  });
  watcher.on('error', stop);
  current.watcher = watcher;
};

const bxelWatch = { start, stop };

export { bxelWatch };
