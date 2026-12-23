/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { MAX_NAMES_FILE_BYTES } from '../names-pack.constants';
import { readNamePack } from '../read-names-pack';
import { pickFreePackId } from './pick-free-pack-id';
import { saveNamesPack } from './save-names-pack';

const importNamesPack = async (files: FileStore, bytes: Uint8Array): Promise<{ id: string }> => {
  if (bytes.length > MAX_NAMES_FILE_BYTES) throw new Error('This names pack is too large to import.');
  const { pack, license } = await readNamePack(bytes);
  const id = await pickFreePackId(files, pack.id);
  await saveNamesPack(files, { ...pack, id }, license);
  return { id };
};

export { importNamesPack };
