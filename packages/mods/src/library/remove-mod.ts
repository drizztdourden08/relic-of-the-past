/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { dropContent } from '../content/drop-content';
import { MODS_DIR } from '../read/read-mod.constants';
import { modFilesPath } from './mod-files-path';

const removeMod = async (files: FileStore, id: string): Promise<void> => {
  await dropContent(files, id);
  await files.remove(`${MODS_DIR}/${id}`);
  await files.remove(modFilesPath(id)).catch(() => undefined);
};

export { removeMod };
