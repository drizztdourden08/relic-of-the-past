/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { isNamePresetId, namePresets } from '../../data/name-presets';
import { getNamesPack } from './get-names-pack';
import { NAMES_DIR } from './names-store.constants';
import type { NamePackSummary } from './names-store.type';
import { summaryOfPack } from './summary-of-pack';

const listNamesPacks = async (files: FileStore): Promise<NamePackSummary[]> => {
  const out: NamePackSummary[] = namePresets().map((pack) => ({ ...summaryOfPack(pack), builtin: true }));
  for (const id of await files.list(NAMES_DIR).catch(() => [])) {
    if (isNamePresetId(id)) continue;
    const pack = await getNamesPack(files, id);
    if (pack) out.push(summaryOfPack(pack));
  }
  return out;
};

export { listNamesPacks };
