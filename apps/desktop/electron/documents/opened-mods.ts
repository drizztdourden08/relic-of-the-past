/* @layer electron-main @kind logic */
import { readFile, stat } from 'fs/promises';
import { basename } from 'path';
import { emit, getMainWindow } from '@drizztdourden08/brock-electron/main';
import { RMOD_LIMITS } from '@rotp/mods';
import type { OpenedModFile } from '@app/ipc';

let waiting: string[] = [];

const readOpened = async (path: string): Promise<OpenedModFile> => {
  const name = basename(path);
  try {
    const { size } = await stat(path);
    return { name, bytes: size > RMOD_LIMITS.bytes ? null : new Uint8Array(await readFile(path)) };
  } catch {
    return { name, bytes: new Uint8Array() };
  }
};

const openedMods = {
  add: (path: string): void => {
    waiting.push(path);
    const win = getMainWindow();
    if (win) emit(win, 'documents:modOpened');
  },
  take: (): Promise<OpenedModFile[]> => {
    const taken = waiting;
    waiting = [];
    return Promise.all(taken.map(readOpened));
  },
};

export { openedMods };
