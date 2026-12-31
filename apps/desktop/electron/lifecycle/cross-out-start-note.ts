/* @layer electron-main @kind logic */
import { readFileSync, writeFileSync } from 'fs';
import type { App } from 'electron';
import { getUserDataPath } from '@drizztdourden08/brock-electron/main';
import { MODS_START_NOTE } from '@app/mods/start/start-note.constants';

const noteIn = (file: string): { open?: boolean; mods?: string[] } => {
  try {
    return JSON.parse(readFileSync(file, 'utf8')) as { open?: boolean; mods?: string[] };
  } catch {
    return {};
  }
};

const crossOut = (): void => {
  const file = getUserDataPath(MODS_START_NOTE);
  const { open = false, mods = [] } = noteIn(file);
  if (open) writeFileSync(file, JSON.stringify({ open: false, mods, good: mods }));
};

const crossOutStartNote = (app: App): void => {
  let hangs = false;
  app.on('web-contents-created', (_event, contents) => {
    contents.on('unresponsive', () => { hangs = true; });
    contents.on('responsive', () => { hangs = false; });
    contents.on('render-process-gone', () => { hangs = true; });
  });
  app.on('before-quit', () => { if (!hangs) crossOut(); });
};

export { crossOutStartNote };
