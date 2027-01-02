/* @layer electron-main @kind logic */
import { getUserDataPath, handle } from '@drizztdourden08/brock-electron/main';
import { shell } from 'electron';
import { mkdir } from 'node:fs/promises';
import type { InvokeResult } from '@app/ipc/invoke/invoke-result.type';
import { appendPerformanceBatch } from './performance-log';
import { performanceDirectory } from './performance-directory';

const resultOf = async (task: () => Promise<void>): Promise<InvokeResult> => {
  try {
    await task();
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
};

const registerPerformanceLogHandlers = (): void => {
  handle('performance:append', (_event, { profileId, records }) => resultOf(() =>
    appendPerformanceBatch(getUserDataPath('profiles'), profileId, records)));

  handle('performance:openFolder', (_event, profileId) => resultOf(async () => {
    const dir = performanceDirectory(getUserDataPath('profiles'), profileId);
    await mkdir(dir, { recursive: true });
    const error = await shell.openPath(dir);
    if (error) throw new Error(error);
  }));
};

export { registerPerformanceLogHandlers };
