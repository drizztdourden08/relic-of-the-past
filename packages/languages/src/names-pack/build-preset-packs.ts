/* @layer shared-storage @kind logic */
import { namePresets } from '../data/name-presets';
import { RNAMES_EXTENSION } from './names-pack.constants';
import { writeNamePack } from './write-names-pack';

type PresetPackFile = { id: string; name: string; bytes: Uint8Array };

const buildPresetPacks = async (): Promise<PresetPackFile[]> => {
  const files: PresetPackFile[] = [];
  for (const pack of namePresets()) {
    files.push({ id: pack.id, name: `${pack.id}.${RNAMES_EXTENSION}`, bytes: await writeNamePack(pack) });
  }
  return files;
};

export { buildPresetPacks };
export type { PresetPackFile };
