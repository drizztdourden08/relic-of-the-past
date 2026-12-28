/* @layer electron-main @kind logic */
import { stat } from 'fs/promises';
import { join } from 'path';
import { shell } from 'electron';
import type { Result } from '@drizztdourden08/brock-core/result';
import { bxelFolder } from './bxel-folder';
import { bxelWatch } from './bxel-watch';

const openInBxel = async (folder: string, fileName: string, onSaved: (fileName: string) => void): Promise<Result> => {
  const dir = bxelFolder.path(folder);
  if (!bxelFolder.isSprite(fileName)) throw new Error('This is not a file of the Bxel link.');
  const file = join(dir, fileName);
  if (!(await stat(file)).isFile()) throw new Error('The file for Bxel is not there.');
  bxelWatch.start(dir, onSaved);
  const error = await shell.openPath(file);
  if (!error) return { success: true };
  bxelWatch.stop();
  return { success: false, error };
};

export { openInBxel };
