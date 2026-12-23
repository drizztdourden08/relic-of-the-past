/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { PackNames } from '../../messages/names';
import { getNamesPack } from './get-names-pack';

const loadPackNames = async (files: FileStore, ids: readonly string[]): Promise<PackNames[]> => {
  const out: PackNames[] = [];
  for (const id of ids) {
    const pack = await getNamesPack(files, id);
    if (pack) out.push({ id: pack.id, declares: pack.declares, values: pack.values });
  }
  return out;
};

export { loadPackNames };
