/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readSpritePack } from '../archive/read-sprite-pack';
import { pickFreeSpritePackId } from './pick-free-sprite-pack-id';
import { saveSpritePack } from './save-sprite-pack';

const importSpritePack = async (files: FileStore, bytes: Uint8Array): Promise<{ id: string; name: string }> => {
  const content = await readSpritePack(bytes);
  const id = await pickFreeSpritePackId(files, content.manifest.id);
  await saveSpritePack(files, id, content);
  return { id, name: content.manifest.name };
};

export { importSpritePack };
