/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { namesPackDir } from './names-pack-dir';

const removeNamesPack = async (files: FileStore, id: string): Promise<void> => {
  await files.remove(namesPackDir(id));
};

export { removeNamesPack };
