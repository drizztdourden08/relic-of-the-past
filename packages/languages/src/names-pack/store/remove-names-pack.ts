/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { namesPackDir } from './names-pack-paths';

const removeNamesPack = (files: FileStore, id: string): Promise<void> => files.remove(namesPackDir(id));

export { removeNamesPack };
