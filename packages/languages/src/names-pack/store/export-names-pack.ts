/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { writeNamePack } from '../write-names-pack';
import { getNamesPack } from './get-names-pack';
import { namesPackLicense } from './names-pack-license';

const exportNamesPack = async (files: FileStore, id: string): Promise<Uint8Array> => {
  const pack = await getNamesPack(files, id);
  if (!pack) throw new Error(`The names pack "${id}" was not found.`);
  const license = await files.readText(namesPackLicense(id)).catch(() => null);
  return writeNamePack(pack, license ?? '');
};

export { exportNamesPack };
