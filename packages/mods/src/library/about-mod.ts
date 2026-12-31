/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { ABOUT_FILE } from './mod-library.constants';
import type { ModAbout } from './mod-library.type';
import { modFilesPath } from './mod-files-path';

const NOTHING_KNOWN: ModAbout = { granted: [], kept: [] };

const aboutMod = {
  read: async (files: Pick<FileStore, 'readText'>, id: string): Promise<ModAbout> => {
    const text = await files.readText(modFilesPath(id, ABOUT_FILE)).catch(() => null);
    if (text === null) return NOTHING_KNOWN;
    try {
      return { ...NOTHING_KNOWN, ...JSON.parse(text) as Partial<ModAbout> };
    } catch {
      return NOTHING_KNOWN;
    }
  },
  write: async (files: FileStore, id: string, about: ModAbout): Promise<void> => {
    await files.mkdir(modFilesPath(id));
    await files.writeText(modFilesPath(id, ABOUT_FILE), JSON.stringify(about, null, 2));
  },
};

export { aboutMod };
