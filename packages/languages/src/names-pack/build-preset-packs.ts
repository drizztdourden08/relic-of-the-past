/* @layer shared-storage @kind logic */
import { namePresets } from '../data/name-presets';
import type { PresetPackFile } from './build-preset-packs.type';
import { RNAMES_EXTENSION } from './names-pack.constants';
import { writeNamePack } from './write-names-pack';

const buildPresetPacks = async (): Promise<PresetPackFile[]> => {
  const files: PresetPackFile[] = [];
  for (const pack of namePresets()) {
    files.push({ id: pack.id, name: `${pack.id}.${RNAMES_EXTENSION}`, bytes: await writeNamePack(pack) });
  }
  return files;
};

export { buildPresetPacks };
