/* @layer electron-main @kind logic */
import { readFileSync, writeFileSync } from 'node:fs';
import type { BrowserWindow } from 'electron';
import { getUserDataPath } from '@drizztdourden08/brock-electron/main';
import { START_FULLSCREEN_FLAG, WINDOW_STATE_DIR, WINDOW_STATE_FILE } from './keep-saved-fullscreen.constants';

const readState = (file: string): Record<string, unknown> | null => {
  try {
    return JSON.parse(readFileSync(file, 'utf-8')) as Record<string, unknown>;
  } catch {
    return null;
  }
};

const putFullscreen = (file: string, isFullscreen: boolean): boolean => {
  const state = readState(file);
  if (state === null) return false;
  try {
    writeFileSync(file, JSON.stringify({ ...state, isFullscreen }, null, 2), 'utf-8');
    return true;
  } catch {
    return false;
  }
};

const keepSavedFullscreen = (win: BrowserWindow, argv: readonly string[]): void => {
  if (!argv.includes(START_FULLSCREEN_FLAG)) return;
  const file = getUserDataPath(WINDOW_STATE_DIR, WINDOW_STATE_FILE);
  const before = readState(file)?.isFullscreen === true;
  win.once('closed', () => putFullscreen(file, before));
};

export { keepSavedFullscreen };
