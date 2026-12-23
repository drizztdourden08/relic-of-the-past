/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readNamePack } from '../read-names-pack';
import { pickFreePackId } from './pick-free-pack-id';
import { saveNamesPack } from './save-names-pack';

const importNamesPack = async (files: FileStore, bytes: Uint8Array): Promise<{ id: string }> => {
  const { pack, license } = await readNamePack(bytes);
  const id = await pickFreePackId(files, pack.id);
  await saveNamesPack(files, { ...pack, id }, license);
  return { id };
};

export { importNamesPack };
