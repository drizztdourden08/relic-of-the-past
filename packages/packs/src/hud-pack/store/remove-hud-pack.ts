/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { hudPackPath } from './hud-pack-path';

const removeHudPack = (files: FileStore, id: string): Promise<void> => files.remove(hudPackPath(id));

export { removeHudPack };
