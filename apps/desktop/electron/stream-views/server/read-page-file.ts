/* @layer electron-main @kind logic */
import { readFile } from 'fs/promises';
import { resolve, sep } from 'path';

const readPageFile = async (roots: readonly string[], relative: string): Promise<Buffer | null> => {
  for (const root of roots) {
    const base = resolve(root);
    const file = resolve(base, relative);
    if (!file.startsWith(base + sep)) return null;
    try {
      return await readFile(file);
    } catch {
      continue;
    }
  }
  return null;
};

export { readPageFile };
