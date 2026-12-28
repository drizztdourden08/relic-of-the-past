/* @layer electron-main @kind logic */
import { getUserDataPath } from '@drizztdourden08/brock-electron/main';
import { BXEL_FILE_EXTENSION } from '@rotp/packs';
import { BXEL_DIR, SAFE_NAME_RE } from './bxel-link.constants';

const isSafe = (name: unknown): name is string => typeof name === 'string' && SAFE_NAME_RE.test(name) && !name.includes('..');

const bxelFolder = {
  path: (folder: string): string => {
    if (!isSafe(folder)) throw new Error('This is not a folder of the Bxel link.');
    return getUserDataPath(BXEL_DIR, folder);
  },
  isSprite: (name: unknown): name is string => isSafe(name) && name.toLowerCase().endsWith(BXEL_FILE_EXTENSION),
};

export { bxelFolder };
