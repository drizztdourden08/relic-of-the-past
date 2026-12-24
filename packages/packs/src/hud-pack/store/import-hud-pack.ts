/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readHudPack } from '../archive/read-hud-pack';
import { pickFreeHudPackId } from './pick-free-hud-pack-id';
import { saveHudPack } from './save-hud-pack';

const importHudPack = async (files: FileStore, bytes: Uint8Array): Promise<{ id: string; name: string }> => {
  const content = await readHudPack(bytes);
  const id = await pickFreeHudPackId(files, content.manifest.id);
  await saveHudPack(files, id, content);
  return { id, name: content.manifest.name };
};

export { importHudPack };
