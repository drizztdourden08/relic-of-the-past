/* @layer shared-storage @kind logic */
import type { RomData } from '@rotp/asset-extraction';
import { namePresets } from '../../data/name-presets';
import { applyConversion, nameCatalog, planConversion } from '../../messages/names';
import { setWithPackNames } from '../../names-pack/layers';
import { duplicateSet } from '../create';
import { exportRlang } from '../export-rlang';
import { writePack } from '../extract';
import { RLANG_EXTENSION } from '../rlang-format';
import { extractRomPack } from '../rom-language';
import { saveSet } from '../write';
import { memoryFiles } from './memory-files';
import { PRESET_PREFIX } from './ready-set-files.constants';
import type { ReadySetFile } from './ready-sets.type';

const readySetFiles = async (rom: RomData): Promise<ReadySetFile[]> => {
  const files = memoryFiles();
  const pack = extractRomPack(rom);
  await writePack(files, pack);

  const language = pack.code;
  const plainId = `ready-${language}`;
  const copy = await duplicateSet(files, language, plainId, `${pack.description} (names as variables)`);
  const plain = applyConversion(copy, planConversion(copy, nameCatalog.all())).set;
  await saveSet(files, plain);
  const out: ReadySetFile[] = [
    { name: `${plainId}.${RLANG_EXTENSION}`, language, preset: null, bytes: await exportRlang(files, plainId) },
  ];

  for (const preset of namePresets()) {
    const id = `${plainId}-${preset.id.replace(PRESET_PREFIX, '')}`;
    const renamed = await duplicateSet(files, plainId, id, `${pack.description} (${preset.title})`);
    await saveSet(files, setWithPackNames(renamed, [{ id: preset.id, declares: preset.declares, values: preset.values }]));
    out.push({ name: `${id}.${RLANG_EXTENSION}`, language, preset: preset.id, bytes: await exportRlang(files, id) });
  }
  return out;
};

export { readySetFiles };
