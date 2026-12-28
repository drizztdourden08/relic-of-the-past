/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { spritePackPath } from './sprite-pack-path';

const removeSpritePack = (files: FileStore, id: string): Promise<void> => files.remove(spritePackPath(id));

export { removeSpritePack };
