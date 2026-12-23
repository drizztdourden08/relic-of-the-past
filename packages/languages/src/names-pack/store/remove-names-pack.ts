/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { isNamePresetId } from '../../data/name-presets';
import { namesPackDir } from './names-pack-paths';

const removeNamesPack = async (files: FileStore, id: string): Promise<void> => {
  if (isNamePresetId(id)) return;
  await files.remove(namesPackDir(id));
};

export { removeNamesPack };
