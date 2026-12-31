/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readMod } from './read-mod';
import { MODS_DIR } from './read-mod.constants';
import type { ReadMod } from './read-mod.type';

const listMods = async (files: FileStore): Promise<ReadMod[]> => {
  const names = await files.list(MODS_DIR).catch(() => []);
  const folders = names.filter((name) => !name.startsWith('.')).sort();
  return Promise.all(folders.map((name) => readMod(files, name)));
};

export { listMods };
